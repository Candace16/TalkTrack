import { useState, useEffect } from 'react';
import { Linking, Platform } from 'react-native';
import { Audio } from 'expo-av';

export const useAudioPermissions = () => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);

  useEffect(() => {
    (async () => {
      const { status } = await Audio.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const requestPermission = async () => {
    const { status } = await Audio.requestPermissionsAsync();
    
    if (status === 'denied') {
      // User permanently denied permission
      openSettings();
    } else {
      setHasPermission(status === 'granted');
    }
    return status === 'granted';
  };

  const openSettings = () => {
    if (Platform.OS === 'ios') {
      Linking.openURL('app-settings:');
    } else {
      Linking.openSettings();
    }
  };

  return { hasPermission, requestPermission, openSettings };
};
