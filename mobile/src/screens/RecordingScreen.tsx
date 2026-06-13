import React, { useState, useRef, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, ActivityIndicator, TouchableOpacity } from 'react-native-paper';
import { useAudioPermissions } from '../hooks/useAudioPermissions';
import { TalkTrackWebSocket } from '@talktrack/shared';
import { Audio } from 'expo-av';
import * as FileSystem from 'expo-file-system';

export const RecordingScreen = ({ route }: any) => {
  const { sessionId, token } = route.params || { sessionId: 'demo', token: 'demo' };
  const { hasPermission, requestPermission } = useAudioPermissions();
  
  const [isRecording, setIsRecording] = useState(false);
  const [wsClient, setWsClient] = useState<TalkTrackWebSocket | null>(null);
  
  const recordingRef = useRef<Audio.Recording | null>(null);
  const chunkIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      stopRecording(); // Cleanup on unmount
    };
  }, []);

  const captureAudioChunk = async () => {
    if (!recordingRef.current) return;
    
    try {
      // 1. Stop current recording to seal the file
      await recordingRef.current.stopAndUnloadAsync();
      const uri = recordingRef.current.getURI();
      
      // 2. Restart a new recording immediately to minimize gap
      const newRecording = new Audio.Recording();
      await newRecording.prepareToRecordAsync(Audio.RecordingOptionsPresets.LOW_QUALITY);
      await newRecording.startAsync();
      recordingRef.current = newRecording;

      // 3. Read the sealed file as Base64 and send over WebSocket
      if (uri && wsClient) {
        const base64Data = await FileSystem.readAsStringAsync(uri, { encoding: FileSystem.EncodingType.Base64 });
        wsClient.sendAudioChunk(base64Data);
        // Optionally delete the temp file here to save space
        await FileSystem.deleteAsync(uri, { idempotent: true });
      }
    } catch (err) {
      console.error("Failed to capture audio chunk", err);
    }
  };

  const startRecording = async () => {
    if (!hasPermission) {
      const granted = await requestPermission();
      if (!granted) return;
    }
    
    try {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });

      // Init WebSocket
      const client = new TalkTrackWebSocket(sessionId, token);
      client.connect();
      setWsClient(client);

      // Start initial recording
      const recording = new Audio.Recording();
      await recording.prepareToRecordAsync(Audio.RecordingOptionsPresets.LOW_QUALITY);
      await recording.startAsync();
      recordingRef.current = recording;
      
      setIsRecording(true);

      // Start the chunking loop (e.g., every 3 seconds for expo-av file overhead)
      // Note: 250ms is too fast for Expo file-system chunking. 3000ms is safer.
      chunkIntervalRef.current = setInterval(captureAudioChunk, 3000);

    } catch (err) {
      console.error('Failed to start recording', err);
    }
  };

  const stopRecording = async () => {
    setIsRecording(false);
    
    if (chunkIntervalRef.current) {
      clearInterval(chunkIntervalRef.current);
    }

    if (recordingRef.current) {
      try {
        await recordingRef.current.stopAndUnloadAsync();
        const uri = recordingRef.current.getURI();
        
        // Send the final chunk
        if (uri && wsClient) {
          const base64Data = await FileSystem.readAsStringAsync(uri, { encoding: FileSystem.EncodingType.Base64 });
          wsClient.sendAudioChunk(base64Data);
        }
      } catch (err) {
        console.error("Error stopping recording", err);
      }
      recordingRef.current = null;
    }

    if (wsClient) {
      wsClient.endStream();
      wsClient.disconnect();
      setWsClient(null);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Live Recording</Text>
      
      {isRecording && <ActivityIndicator size="large" color="#00BFA5" style={styles.loader} />}

      <TouchableOpacity 
        style={[styles.recordButton, isRecording ? styles.stopButton : null]} 
        onPress={isRecording ? stopRecording : startRecording}
      >
        <Text style={styles.buttonText}>{isRecording ? 'Stop Recording' : 'Start Recording'}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F14',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#F7F8FC',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 40,
  },
  loader: {
    marginBottom: 20,
  },
  recordButton: {
    backgroundColor: '#5B4FCF',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 30,
  },
  stopButton: {
    backgroundColor: '#EF4444',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  }
});
