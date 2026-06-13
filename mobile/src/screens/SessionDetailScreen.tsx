import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Text, Card, useTheme, ActivityIndicator, Divider, IconButton } from 'react-native-paper';
import { useAuthStore, apiClient, Session } from '@talktrack/shared';

export const SessionDetailScreen = ({ route }: any) => {
  const { sessionId } = route.params;
  const theme = useTheme();
  const token = useAuthStore(state => state.token);
  
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSessionDetail = async () => {
      try {
        const response = await apiClient.get(`/sessions/${sessionId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setSession(response.data);
      } catch (err) {
        console.error("Failed to load session details", err);
      } finally {
        setLoading(false);
      }
    };
    
    if (token) fetchSessionDetail();
  }, [sessionId, token]);

  if (loading) {
    return <ActivityIndicator style={{ flex: 1, backgroundColor: '#0F0F14' }} size="large" />;
  }

  if (!session) {
    return (
      <View style={styles.container}>
        <Text style={{ color: theme.colors.error }}>Session not found.</Text>
      </View>
    );
  }

  // Safely extract summary and action items (handling any missing JSON fields)
  const summaryJson = session as any; // Cast for now, we'd add it to types normally
  const execSummary = summaryJson.summary_json?.executive_summary || "No summary generated yet.";
  
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text variant="headlineSmall" style={{ color: theme.colors.onSurface, fontWeight: 'bold' }}>
          {session.title}
        </Text>
        <View style={styles.headerRow}>
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
            {new Date(session.created_at).toLocaleDateString()}
          </Text>
          <Text variant="bodyMedium" style={{ color: theme.colors.onSurfaceVariant }}>
            {session.duration_seconds}s
          </Text>
        </View>
        <View style={styles.actionsRow}>
          <IconButton icon="share-variant" iconColor={theme.colors.secondary} size={24} onPress={() => {}} />
          <IconButton icon="download" iconColor={theme.colors.secondary} size={24} onPress={() => {}} />
        </View>
      </View>

      {/* Summary Card */}
      <Card style={styles.card}>
        <Card.Title title="Executive Summary" titleStyle={{ color: theme.colors.primary, fontWeight: 'bold' }} />
        <Card.Content>
          <Text style={{ color: theme.colors.onSurface }}>{execSummary}</Text>
        </Card.Content>
      </Card>

      {/* Transcript Area Placeholder */}
      <Card style={styles.card}>
        <Card.Title title="Transcript" titleStyle={{ color: theme.colors.primary, fontWeight: 'bold' }} />
        <Card.Content>
          <Text style={{ color: theme.colors.onSurfaceVariant, fontStyle: 'italic' }}>
            [ Transcript segments will be mapped here ]
          </Text>
        </Card.Content>
      </Card>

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
    marginBottom: 24,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 8,
  },
  card: {
    marginBottom: 16,
    backgroundColor: '#1A1A2E',
  }
});
