import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button, useTheme, Divider } from 'react-native-paper';
import { useAuthStore } from '@talktrack/shared';

export const SettingsScreen = () => {
  const theme = useTheme();
  const logout = useAuthStore(state => state.logout);

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={{ color: theme.colors.primary, fontWeight: 'bold', marginBottom: 20 }}>
        Settings
      </Text>
      
      <View style={styles.section}>
        <Text style={{ color: theme.colors.onSurface, marginBottom: 10 }}>Account Preferences</Text>
        <Divider style={{ backgroundColor: theme.colors.surfaceVariant, marginBottom: 20 }} />
        {/* Placeholder for settings toggles */}
      </View>

      <Button 
        mode="outlined" 
        textColor={theme.colors.error} 
        style={{ borderColor: theme.colors.error, marginTop: 40 }}
        onPress={logout}
      >
        Log Out
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F14',
    padding: 16,
  },
  section: {
    marginTop: 20,
  }
});
