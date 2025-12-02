
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const ProfileScreen = () => {
  const { user, updateProfile, logout } = useAuth();
  const navigation = useNavigation<any>();

  const [username, setUsername] = useState(user?.username || '');
  const [email, setEmail] = useState(user?.email || '');

  const handleUpdate = async () => {
    if (!username.trim() || !email.trim()) {
      Alert.alert('Error', 'Fields cannot be empty');
      return;
    }

    await updateProfile({ username: username.trim(), email: email.trim() });
    Alert.alert('Success', 'Profile updated!');
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', onPress: async () => {
        await logout();
        navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
      }},
    ]);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>Profile</Text>
        <View style={{ width: 28 }} />
      </View>

      <View style={styles.card}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={60} color="#00d4ff" />
        </View>

        <Text style={styles.label}>Username</Text>
        <TextInput
          style={styles.input}
          value={username}
          onChangeText={setUsername}
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />

        <TouchableOpacity style={styles.updateButton} onPress={handleUpdate}>
          <Text style={styles.updateText}>Update Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, paddingTop: 60 },
  title: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  card: { backgroundColor: '#111', margin: 20, borderRadius: 20, padding: 30, alignItems: 'center' },
  avatar: { backgroundColor: '#222', padding: 20, borderRadius: 50, marginBottom: 30 },
  label: { color: '#888', alignSelf: 'flex-start', marginLeft: 10, marginBottom: 5 },
  input: {
    backgroundColor: '#222',
    color: '#fff',
    width: '100%',
    padding: 18,
    borderRadius: 12,
    marginBottom: 20,
    fontSize: 16,
  },
  updateButton: { backgroundColor: '#00d4ff', padding: 18, borderRadius: 12, width: '100%', alignItems: 'center', marginTop: 10 },
  updateText: { color: '#000', fontWeight: 'bold', fontSize: 18 },
  logoutButton: { backgroundColor: '#333', padding: 18, borderRadius: 12, width: '100%', alignItems: 'center', marginTop: 20 },
  logoutText: { color: '#ff4444', fontWeight: 'bold', fontSize: 18 },
});

export default ProfileScreen;
