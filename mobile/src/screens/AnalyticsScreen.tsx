import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { BarChart } from 'react-native-chart-kit';

export const AnalyticsScreen = () => {
  const theme = useTheme();

  const data = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    datasets: [
      {
        data: [20, 45, 28, 80, 99],
      },
    ],
  };

  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={{ color: theme.colors.primary, fontWeight: 'bold', marginBottom: 20 }}>
        Analytics
      </Text>
      
      <Text variant="titleMedium" style={{ color: theme.colors.onSurface, marginBottom: 10 }}>
        Speaker Time (Minutes)
      </Text>

      <BarChart
        data={data}
        width={Dimensions.get('window').width - 32} // from react-native
        height={220}
        yAxisLabel=""
        yAxisSuffix="m"
        chartConfig={{
          backgroundColor: '#1A1A2E',
          backgroundGradientFrom: '#1A1A2E',
          backgroundGradientTo: '#1A1A2E',
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(0, 191, 165, ${opacity})`, // Teal color
          labelColor: (opacity = 1) => `rgba(247, 248, 252, ${opacity})`, // Light text
          style: {
            borderRadius: 16,
          },
        }}
        style={{
          marginVertical: 8,
          borderRadius: 16,
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F14',
    padding: 16,
  }
});
