import React from 'react';
import { MD3DarkTheme, DefaultTheme, Provider as PaperProvider } from 'react-native-paper';

// Using the requested primary (Deep violet #5B4FCF) and accent (Teal #00BFA5) colors
// with dark background (#0F0F14)

export const talkTrackDarkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#5B4FCF',
    secondary: '#00BFA5',
    background: '#0F0F14',
    surface: '#1A1A2E',
    surfaceVariant: '#2A2A3E',
    onSurface: '#F7F8FC',
    onBackground: '#F7F8FC',
    error: '#EF4444',
    elevation: {
      ...MD3DarkTheme.colors.elevation,
      level1: '#1A1A2E',
      level2: '#2A2A3E',
    }
  },
};

// Light theme placeholder (spec mainly implies dark mode but we define it just in case)
export const talkTrackLightTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#5B4FCF',
    secondary: '#00BFA5',
    background: '#F7F8FC',
    surface: '#FFFFFF',
    onSurface: '#1A1A2E',
    onBackground: '#1A1A2E',
    error: '#EF4444',
  },
};
