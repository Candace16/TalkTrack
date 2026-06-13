import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';

export const ActionItemsScreen = () => {
  const theme = useTheme();

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={{ color: theme.colors.primary, fontWeight: 'bold', marginBottom: 20 }}>
        Action Items
      </Text>
      <Text style={{ color: theme.colors.onSurfaceVariant }}>
        Global action items tracker will be rendered here.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F14',
    padding: 16,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
