import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from 'react-native-paper';

// Stubs for screens to be built
import { HomeScreen } from '../screens/HomeScreen';
import { RecordingScreen } from '../screens/RecordingScreen';
import { SessionsScreen } from '../screens/SessionsScreen';
import { ActionItemsScreen } from '../screens/ActionItemsScreen';
import { SettingsScreen } from '../screens/SettingsScreen';

import { AnalyticsScreen } from '../screens/AnalyticsScreen';

const Tab = createBottomTabNavigator();

export const TabNavigator = () => {
  const theme = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.background,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: theme.colors.surfaceVariant,
        },
        headerTintColor: theme.colors.onBackground,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.surfaceVariant,
        },
        tabBarActiveTintColor: theme.colors.secondary, // Teal for active tabs
        tabBarInactiveTintColor: '#6B7280',
      }}
    >
      <Tab.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="home" color={color} size={24} />
        }}
      />
      <Tab.Screen 
        name="Sessions" 
        component={SessionsScreen} 
        options={{
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="format-list-bulleted" color={color} size={24} />
        }}
      />
      <Tab.Screen 
        name="Record" 
        component={RecordingScreen} 
        options={{
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="microphone" color={color} size={28} />,
          tabBarLabelStyle: { fontWeight: 'bold' }
        }}
      />
      <Tab.Screen 
        name="Analytics" 
        component={AnalyticsScreen} 
        options={{
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="chart-bar" color={color} size={24} />
        }}
      />
      <Tab.Screen 
        name="Action Items" 
        component={ActionItemsScreen} 
        options={{
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="check-circle-outline" color={color} size={24} />
        }}
      />
      <Tab.Screen 
        name="Settings" 
        component={SettingsScreen} 
        options={{
          tabBarIcon: ({ color }) => <MaterialCommunityIcons name="cog" color={color} size={24} />
        }}
      />
    </Tab.Navigator>
  );
};
