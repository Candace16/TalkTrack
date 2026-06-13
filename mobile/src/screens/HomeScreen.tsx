import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, Avatar, Button, useTheme, ActivityIndicator } from 'react-native-paper';
import { useAuthStore, apiClient, Session } from '@talktrack/shared';
import * as DocumentPicker from 'expo-document-picker';

export const HomeScreen = ({ navigation }: any) => {
  const theme = useTheme();
  const user = useAuthStore(state => state.user);
  const token = useAuthStore(state => state.token);
  
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const response = await apiClient.get('/sessions', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setSessions(response.data.slice(0, 5));
      } catch (err) {
        console.error("Failed to load sessions", err);
      } finally {
        setLoading(false);
      }
    };
    
    if (token) fetchSessions();
  }, [token]);

  const handleImportAudio = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['audio/*'],
        copyToCacheDirectory: true,
      });

      if (result.canceled || !result.assets || result.assets.length === 0) {
        return;
      }

      const file = result.assets[0];
      setUploading(true);

      const formData = new FormData();
      formData.append('file', {
        uri: file.uri,
        name: file.name,
        type: file.mimeType || 'audio/mpeg',
      } as any);

      await apiClient.post('/sessions/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`,
        },
      });

      // Refresh sessions
      const response = await apiClient.get('/sessions', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSessions(response.data.slice(0, 5));
      alert("File uploaded and processing started!");
    } catch (err) {
      console.error("Upload failed", err);
      alert("Failed to upload file");
    } finally {
      setUploading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header Profile */}
      <View style={styles.header}>
        <View>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurfaceVariant }}>Welcome back,</Text>
          <Text variant="headlineSmall" style={{ color: theme.colors.onSurface, fontWeight: 'bold' }}>
            {user?.full_name || 'User'}
          </Text>
        </View>
        <Avatar.Text size={48} label={user?.full_name?.substring(0,2).toUpperCase() || 'U'} style={{ backgroundColor: theme.colors.primary }} />
      </View>

      {/* Quick Stats */}
      <View style={styles.statsRow}>
        <Card style={[styles.statCard, { backgroundColor: theme.colors.surfaceVariant }]}>
          <Card.Content>
            <Text variant="titleLarge" style={{ color: theme.colors.secondary, fontWeight: 'bold' }}>{sessions.length}</Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>Total Sessions</Text>
          </Card.Content>
        </Card>
        <Card style={[styles.statCard, { backgroundColor: theme.colors.surfaceVariant }]}>
          <Card.Content>
            <Text variant="titleLarge" style={{ color: theme.colors.secondary, fontWeight: 'bold' }}>12</Text>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>Action Items</Text>
          </Card.Content>
        </Card>
      </View>

      {/* Primary Actions */}
      <Button 
        mode="contained" 
        icon="microphone" 
        style={styles.actionButton}
        contentStyle={{ paddingVertical: 12 }}
        onPress={() => navigation.navigate('Record')}
      >
        Start New Recording
      </Button>
      <Button 
        mode="outlined" 
        icon="upload" 
        loading={uploading}
        disabled={uploading}
        style={styles.actionButtonSecondary}
        contentStyle={{ paddingVertical: 12 }}
        textColor={theme.colors.secondary}
        onPress={handleImportAudio}
      >
        {uploading ? 'Uploading...' : 'Import Audio File'}
      </Button>

      {/* Recent Sessions */}
      <View style={styles.recentSection}>
        <View style={styles.sectionHeader}>
          <Text variant="titleMedium" style={{ color: theme.colors.onSurface, fontWeight: 'bold' }}>Recent Sessions</Text>
          <Button mode="text" onPress={() => navigation.navigate('Sessions')} compact>See All</Button>
        </View>
        
        {loading ? (
          <ActivityIndicator style={{ marginTop: 20 }} />
        ) : sessions.length === 0 ? (
          <Text style={{ textAlign: 'center', marginTop: 20, color: theme.colors.onSurfaceVariant }}>No sessions yet.</Text>
        ) : (
          sessions.map(session => (
            <Card key={session.id} style={styles.sessionCard} onPress={() => navigation.navigate('SessionDetail', { sessionId: session.id })}>
              <Card.Title 
                title={session.title} 
                subtitle={`${new Date(session.created_at).toLocaleDateString()} • ${session.duration_seconds}s`}
                left={(props) => <Avatar.Icon {...props} icon="account-group" size={40} style={{ backgroundColor: theme.colors.primary }}/>}
                titleStyle={{ color: theme.colors.onSurface }}
                subtitleStyle={{ color: theme.colors.onSurfaceVariant }}
              />
            </Card>
          ))
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F14',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 8,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  statCard: {
    flex: 0.48,
  },
  actionButton: {
    marginBottom: 12,
    borderRadius: 12,
  },
  actionButtonSecondary: {
    marginBottom: 24,
    borderRadius: 12,
    borderColor: '#00BFA5',
  },
  recentSection: {
    marginBottom: 40,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sessionCard: {
    marginBottom: 12,
    backgroundColor: '#1A1A2E',
  }
});
