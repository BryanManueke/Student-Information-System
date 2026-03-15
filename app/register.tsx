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
import { RolePicker } from '../components/ui/RolePicker';

export default function RegisterScreen() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('Student');
    const [isLoading, setIsLoading] = useState(false);

    const registerMutation = useMutation(api.auth.register);

    const handleRegister = async () => {
        if (!name || !email || !username || !password) {
            Alert.alert('Error', 'Semua form harus diisi');
            return;
        }

        setIsLoading(true);
        try {
            await registerMutation({
                name,
                email,
                username,
                password,
                role: role as any,
            });
            Alert.alert('Berhasil', 'Pendaftaran akun sukses. Silakan login.');
            router.replace('/');
        } catch (error: any) {
            Alert.alert('Pendaftaran Gagal', error.message || 'Terjadi kesalahan saat mendaftar');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                style={styles.keyboardView}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>

                    <AuthHeader title="Daftar Akun Baru" />

                    <Card title="Silakan lengkapi data Anda">
                        <Input
                            label="Nama Lengkap"
                            placeholder="Masukkan nama lengkap Anda"
                            value={name}
                            onChangeText={setName}
                            editable={!isLoading}
                        />

                        <Input
                            label="Email"
                            placeholder="Masukkan alamat email Anda"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            editable={!isLoading}
                        />

                        <Input
                            label="Username (Bebas)"
                            placeholder="Pilih sebuah username"
                            value={username}
                            onChangeText={setUsername}
                            autoCapitalize="none"
                            editable={!isLoading}
                        />

                        <Input
                            label="Password"
                            placeholder="Pilih password"
                            secureTextEntry
                            value={password}
                            onChangeText={setPassword}
                            editable={!isLoading}
                        />

                        <RolePicker
                            label="Pilih Peran"
                            role={role}
                            onRoleChange={setRole}
                            disabled={isLoading}
                        />

                        <Button
                            title="Daftar Akun"
                            onPress={handleRegister}
                            loading={isLoading}
                            style={{ marginTop: 8 }}
                        />

                        <View style={styles.linkContainer}>
                            <Text style={styles.linkText}>Sudah punya akun? </Text>
                            <TouchableOpacity onPress={() => router.back()} disabled={isLoading}>
                                <Text style={styles.linkButton}>Kembali ke Login</Text>
                            </TouchableOpacity>
                        </View>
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
    linkContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 20,
    },
    linkText: {
        color: '#6B7280',
        fontSize: 14,
    },
    linkButton: {
        color: '#4F46E5',
        fontSize: 14,
        fontWeight: 'bold',
    },
});
