import React, { useEffect, useState } from 'react';
import { View, StyleSheet, FlatList } from 'react-native';
import { Text, Card, Avatar, useTheme, ActivityIndicator, Searchbar, Chip } from 'react-native-paper';
import { useAuthStore, apiClient, Session } from '@talktrack/shared';

export const SessionsScreen = ({ navigation }: any) => {
  const theme = useTheme();
  const token = useAuthStore(state => state.token);
  
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchSessions = async () => {
      try {
        const response = await apiClient.get('/sessions', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setSessions(response.data);
      } catch (err) {
        console.error("Failed to load sessions", err);
      } finally {
        setLoading(false);
      }
    };
    
    if (token) fetchSessions();
  }, [token]);

  const filteredSessions = sessions.filter(s => s.title.toLowerCase().includes(searchQuery.toLowerCase()));

  const renderItem = ({ item }: { item: Session }) => (
    <Card style={styles.sessionCard} onPress={() => navigation.navigate('SessionDetail', { sessionId: item.id })}>
      <Card.Title 
        title={item.title} 
        subtitle={`${new Date(item.created_at).toLocaleDateString()} • ${item.duration_seconds}s`}
        left={(props) => <Avatar.Icon {...props} icon="account-group" size={40} style={{ backgroundColor: theme.colors.primary }}/>}
        titleStyle={{ color: theme.colors.onSurface, fontWeight: 'bold' }}
        subtitleStyle={{ color: theme.colors.onSurfaceVariant }}
      />
      <Card.Content>
        <View style={styles.chipRow}>
          <Chip textStyle={{ color: theme.colors.onSurfaceVariant }} style={styles.chip}>{item.speaker_count} Speakers</Chip>
          <Chip textStyle={{ color: theme.colors.secondary }} style={styles.chipStatus}>{item.status.toUpperCase()}</Chip>
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Search transcripts..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchBar}
        iconColor={theme.colors.secondary}
        inputStyle={{ color: theme.colors.onSurface }}
      />
      
      {loading ? (
        <ActivityIndicator style={{ marginTop: 40 }} size="large" />
      ) : (
        <FlatList
          data={filteredSessions}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
          ListEmptyComponent={
            <Text style={{ textAlign: 'center', marginTop: 40, color: theme.colors.onSurfaceVariant }}>
              No sessions found.
            </Text>
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F14',
    padding: 16,
  },
  searchBar: {
    marginBottom: 16,
    backgroundColor: '#1A1A2E',
  },
  sessionCard: {
    marginBottom: 12,
    backgroundColor: '#1A1A2E',
  },
  chipRow: {
    flexDirection: 'row',
    marginTop: 8,
  },
  chip: {
    backgroundColor: '#2A2A3E',
    marginRight: 8,
  },
  chipStatus: {
    backgroundColor: 'rgba(0, 191, 165, 0.1)',
  }
});
