import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuth } from './auth/AuthContext';

export default function LoginScreen() {
  const [name, setName] = useState('');
  const [role, setRole] = useState<'seller' | 'admin'>('seller');
  const router = useRouter();
  const { signIn } = useAuth();

  function submit() {
    if (!name) return;
    signIn({ name, role });
    // Redirect to the seller dashboard (vendedor). '/' no longer exists.
    router.replace('/vendedor' as any);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Iniciar sesión (mock)</Text>
      <TextInput
        placeholder="Nombre"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <View style={styles.roleRow}>
        <TouchableOpacity
          style={[styles.roleButton, role === 'seller' && styles.roleActive]}
          onPress={() => setRole('seller')}
        >
          <Text>Vendedor</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.roleButton, role === 'admin' && styles.roleActive]}
          onPress={() => setRole('admin')}
        >
          <Text>Administrador</Text>
        </TouchableOpacity>
      </View>

      <Button title="Entrar" onPress={submit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    marginBottom: 12,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 6,
    marginBottom: 12,
  },
  roleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  roleButton: {
    flex: 1,
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    marginHorizontal: 6,
  },
  roleActive: {
    backgroundColor: '#e6f7ff',
    borderColor: '#66c2ff',
  },
});
