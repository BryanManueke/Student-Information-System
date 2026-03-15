import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

export const AuthHeader = ({ title = "Selamat Datang" }: { title?: string }) => {
    return (
        <View style={styles.headerContainer}>
            <Image
                source={{ uri: 'https://upload.wikimedia.org/wikipedia/id/0/07/Logo_Unklab.png' }}
                style={styles.logo}
                resizeMode="contain"
            />
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.mainTitle}>Portal Student Information System</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    headerContainer: {
        alignItems: 'center',
        marginBottom: 24,
        marginTop: 10,
    },
    logo: {
        width: 80,
        height: 80,
        marginBottom: 16,
    },
    title: {
        fontSize: 16,
        fontWeight: '600',
        color: '#6B7280',
        marginBottom: 4,
        textAlign: 'center',
    },
    mainTitle: {
        fontSize: 22,
        fontWeight: '800',
        color: '#1F2937',
        marginBottom: 8,
        textAlign: 'center',
        letterSpacing: -0.5,
    },
});
