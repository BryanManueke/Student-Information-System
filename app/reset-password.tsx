import { Ionicons } from '@expo/vector-icons';
import { useMutation } from 'convex/react';
import { router } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { api } from '../convex/_generated/api';

// Import UI Components
import { AuthHeader } from '../components/auth/AuthHeader';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';

export default function ResetPasswordScreen() {
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [step, setStep] = useState(1); // 1: Email, 2: New Password, 3: Success
  const [isLoading, setIsLoading] = useState(false);

  const resetPasswordMutation = useMutation(api.auth.resetPassword);

  const handleSendLink = () => {
    if (!email) {
      Alert.alert('Perhatian', 'Mohon masukkan email Anda.');
      return;
    }
    setStep(2);
  };

  const handleResetPassword = async () => {
    if (!newPassword) {
      Alert.alert('Perhatian', 'Mohon masukkan password baru.');
      return;
    }

    setIsLoading(true);
    try {
      await resetPasswordMutation({ email, newPassword });
      setStep(3);
    } catch (error: any) {
      Alert.alert('Gagal', error.message || 'Terjadi kesalahan saat mereset password.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToLogin = () => {
    router.replace('/');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

          <AuthHeader title="Atur Ulang Password" />

          <Card>
            {step === 1 && (
              <View>
                <Text style={styles.stepTitle}>Langkah 1: Verifikasi Email</Text>
                <Text style={styles.stepDescription}>Masukkan email terdaftar Anda untuk mengatur ulang password.</Text>

                <Input
                  label="Email"
                  placeholder="Masukkan email Anda"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  value={email}
                  onChangeText={setEmail}
                />

                <Button
                  title="Lanjutkan"
                  onPress={handleSendLink}
                  style={{ marginTop: 8 }}
                />
              </View>
            )}

            {step === 2 && (
              <View>
                <Text style={styles.stepTitle}>Langkah 2: Password Baru</Text>
                <Text style={styles.stepDescription}>Masukkan password baru untuk akun dengan email {email}</Text>

                <Input
                  label="Password Baru"
                  placeholder="Password baru Anda"
                  secureTextEntry
                  value={newPassword}
                  onChangeText={setNewPassword}
                />

                <Button
                  title="Simpan Password Baru"
                  onPress={handleResetPassword}
                  loading={isLoading}
                  style={{ marginTop: 8 }}
                />

                <Button
                  title="Ganti Email"
                  variant="outline"
                  onPress={() => setStep(1)}
                  style={{ marginTop: 12 }}
                />
              </View>
            )}

            {step === 3 && (
              <View style={{ alignItems: 'center' }}>
                <View style={styles.successIconContainer}>
                  <Ionicons name="checkmark-circle" size={50} color="#16A34A" />
                </View>
                <Text style={styles.successTitle}>Berhasil!</Text>
                <Text style={styles.successDescription}>
                  Password Anda telah berhasil diperbarui. Silakan masuk kembali.
                </Text>
                <Button
                  title="Kembali ke Login"
                  onPress={handleBackToLogin}
                  style={{ width: '100%', marginTop: 20 }}
                />
              </View>
            )}

            {step < 3 && (
              <TouchableOpacity onPress={handleBackToLogin} style={styles.backButton}>
                <Text style={styles.backButtonText}>Kembali ke Login</Text>
              </TouchableOpacity>
            )}
          </Card>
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
  stepTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  stepDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 20,
    lineHeight: 20,
  },
  backButton: {
    marginTop: 20,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#6B7280',
    fontSize: 14,
    fontWeight: '500',
  },
  successIconContainer: {
    marginBottom: 16,
  },
  successTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 8,
  },
  successDescription: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 20,
  },
});
