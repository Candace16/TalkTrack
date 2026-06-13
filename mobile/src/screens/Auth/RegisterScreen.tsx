import React, { useState } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { TextInput, Button, Text, useTheme } from 'react-native-paper';
import { apiClient } from '@talktrack/shared';

export const RegisterScreen = ({ navigation }: any) => {
  const theme = useTheme();
  
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [organization, setOrganization] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async () => {
    setLoading(true);
    setError('');
    try {
      await apiClient.post('/auth/register', {
        email,
        password,
        full_name: fullName,
        organization,
        role: 'host'
      });
      // Redirect to Login on success
      navigation.navigate('Login');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text variant="headlineLarge" style={{ color: theme.colors.primary, fontWeight: 'bold', marginBottom: 20 }}>
        Create Account
      </Text>
      
      {error ? <Text style={{ color: theme.colors.error, marginBottom: 10 }}>{error}</Text> : null}
      
      <TextInput
        label="Full Name"
        value={fullName}
        onChangeText={setFullName}
        style={styles.input}
        mode="outlined"
      />

      <TextInput
        label="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        style={styles.input}
        mode="outlined"
      />
      
      <TextInput
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
        mode="outlined"
      />

      <TextInput
        label="Organization (Optional)"
        value={organization}
        onChangeText={setOrganization}
        style={styles.input}
        mode="outlined"
      />
      
      <Button 
        mode="contained" 
        onPress={handleRegister} 
        loading={loading}
        style={styles.button}
        contentStyle={{ paddingVertical: 8 }}
      >
        Sign Up
      </Button>
      
      <Button 
        mode="text" 
        onPress={() => navigation.navigate('Login')}
        textColor={theme.colors.secondary}
      >
        Already have an account? Sign In
      </Button>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#0F0F14'
  },
  input: {
    marginBottom: 16,
  },
  button: {
    marginTop: 8,
    marginBottom: 24,
  }
});
