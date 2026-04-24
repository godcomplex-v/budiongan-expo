import React, { useState } from 'react';
import {
  View, Text, TextInput, Button, StyleSheet, Alert
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
  console.log('🔐 LoginScreen rendered');

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const mockUser = {
    username: 'admin',
    password: '1234',
  };

  const handleLogin = () => {
    console.log('🟡 Login button pressed');
    console.log('👉 Username:', username);
    console.log('👉 Password:', password);

    if (username === mockUser.username && password === mockUser.password) {
      console.log('✅ Login success');
      navigation.replace('Home');
    } else {
      console.log('❌ Login failed');
      Alert.alert('Error', 'Invalid credentials');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        placeholder="Username"
        style={styles.input}
        onChangeText={setUsername}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        onChangeText={setPassword}
      />

      <Button title="Login" onPress={handleLogin} />

      <Text style={styles.hint}>Try: admin / 1234</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 28, marginBottom: 20, textAlign: 'center' },
  input: {
    borderWidth: 1,
    padding: 10,
    marginBottom: 15,
    borderRadius: 8,
  },
  hint: { marginTop: 10, textAlign: 'center', color: 'gray' },
});