import { Ionicons } from '@expo/vector-icons';
import { useMutation } from 'convex/react';
import { router } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { api } from '../convex/_generated/api';
import { useAuth } from './context/AuthContext';

// Import UI Components
import { AuthHeader } from '../components/auth/AuthHeader';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { RolePicker } from '../components/ui/RolePicker';

export default function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Student');
  const [isLoading, setIsLoading] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const scrollViewRef = useRef<ScrollView>(null);
  const passwordRef = useRef<TextInput>(null);

  const loginMutation = useMutation(api.auth.login);
  const { signIn } = useAuth();

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert('Perhatian', 'Username dan Password tidak boleh kosong.');
      return;
    }

    setIsLoading(true);
    try {
      const user = await loginMutation({ username, password });
      await signIn(user);
      router.replace('/dashboard');
    } catch (error: any) {
      Alert.alert('Login Gagal', error.message || 'Username atau password yang Anda masukkan salah.');
    } finally {
      setIsLoading(false);
    }
  };

  const scrollToPassword = () => {
    // Memberikan sedikit delay agar keyboard muncul dulu baru scroll
    setTimeout(() => {
      scrollViewRef.current?.scrollTo({ y: 120, animated: true });
    }, 100);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          ref={scrollViewRef}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >

          <AuthHeader />

          <Card title="Masuk ke Akun Anda">
            <RolePicker
              role={role}
              onRoleChange={setRole}
              disabled={isLoading}
            />

            <Input
              label="Username"
              placeholder="Masukan Username"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
              editable={!isLoading}
              returnKeyType="next"
              onSubmitEditing={() => {
                passwordRef.current?.focus();
                scrollToPassword();
              }}
              blurOnSubmit={false}
            />

            <Input
              ref={passwordRef}
              label="Password"
              placeholder="Masukan Password"
              secureTextEntry={!isPasswordVisible}
              value={password}
              onChangeText={setPassword}
              editable={!isLoading}
              onFocus={scrollToPassword}
              returnKeyType="done"
              onSubmitEditing={handleLogin}
              rightElement={
                <TouchableOpacity
                  onPress={() => setIsPasswordVisible(!isPasswordVisible)}
                  style={styles.eyeButton}
                  activeOpacity={0.6}
                >
                  <Ionicons
                    name={isPasswordVisible ? "eye-off-outline" : "eye-outline"}
                    size={22}
                    color="#6B7280"
                  />
                </TouchableOpacity>
              }
            />

            <Button
              title="Log In"
              onPress={handleLogin}
              loading={isLoading}
              style={{ marginTop: 8 }}
            />

            <TouchableOpacity
              style={styles.forgotPasswordContainer}
              onPress={() => router.push('/reset-password')}
            >
              <Text style={styles.forgotPasswordText}>Lupa Password?</Text>
            </TouchableOpacity>
          </Card>

          <View style={styles.footerContainer}>
            <Text style={styles.footerText}>Pengguna baru di Sistem Informasi ini?</Text>
            <TouchableOpacity onPress={() => router.push('/register')} disabled={isLoading} activeOpacity={0.7}>
              <Text style={styles.footerLink}>Buat Akun Sekarang</Text>
            </TouchableOpacity>
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
    maxWidth: 480,
    width: '100%',
    alignSelf: 'center',
  },
  forgotPasswordContainer: {
    alignItems: 'center',
    marginTop: 16,
  },
  forgotPasswordText: {
    color: '#6B7280',
    fontSize: 14,
    fontWeight: '500',
  },
  footerContainer: {
    alignItems: 'center',
    marginTop: 8,
    paddingBottom: 20,
  },
  footerText: {
    color: '#6B7280',
    fontSize: 14,
    marginBottom: 6,
  },
  footerLink: {
    color: '#4F46E5',
    fontSize: 15,
    fontWeight: 'bold',
  },
  eyeButton: {
    padding: 4,
  },
});
