import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface HasilProps {
    admissionData: any;
    setActiveTab: (tab: string) => void;
}

export default function Hasil({ admissionData, setActiveTab }: HasilProps) {
    const isAccepted = admissionData?.registration_status === 'Accepted';

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <View style={styles.header}>
                    <View style={styles.headerIcon}>
                        <Ionicons name="ribbon-outline" size={24} color="#6366F1" />
                    </View>
                    <View>
                        <Text style={styles.headerTitle}>Hasil Keputusan</Text>
                        <Text style={styles.headerSubtitle}>Proses Seleksi Calon Mahasiswa</Text>
                    </View>
                </View>

                {isAccepted ? (
                    <View style={styles.successContent}>
                        <View style={styles.congratsLabel}>
                            <Text style={styles.congratsLabelText}>OFFICIAL ADMISSION</Text>
                        </View>

                        <Text style={styles.statusMainText}>Selamat, {admissionData.full_name?.split(' ')[0]}!</Text>
                        <Text style={styles.statusSubText}>
                            Anda secara resmi dinyatakan <Text style={styles.boldText}>LULUS</Text> tahap seleksi akademik untuk program studi:
                        </Text>

                        <View style={styles.resultDetails}>
                            <View style={styles.detailRow}>
                                <Ionicons name="business-outline" size={20} color="#64748B" />
                                <View>
                                    <Text style={styles.detailLabel}>FAKULTAS</Text>
                                    <Text style={styles.detailValue}>{admissionData.faculty}</Text>
                                </View>
                            </View>
                            <View style={styles.detailRow}>
                                <Ionicons name="school-outline" size={20} color="#64748B" />
                                <View>
                                    <Text style={styles.detailLabel}>PROGRAM STUDI</Text>
                                    <Text style={styles.detailValue}>{admissionData.study_program}</Text>
                                </View>
                            </View>
                        </View>

                        <TouchableOpacity
                            style={styles.actionButton}
                            onPress={() => setActiveTab('payment')}
                        >
                            <Text style={styles.actionButtonText}>Konfirmasi & Lanjut Pembayaran</Text>
                            <Ionicons name="arrow-forward" size={18} color="#FFF" />
                        </TouchableOpacity>
                    </View>
                ) : (
                    <View style={styles.pendingContent}>
                        <View style={styles.pendingIconBox}>
                            <Ionicons name="hourglass-outline" size={48} color="#94A3B8" />
                        </View>
                        <Text style={styles.pendingTitle}>Hasil Belum Tersedia</Text>
                        <Text style={styles.pendingDesc}>
                            Tim akademik sedang meninjau pendaftaran Anda. Hasil seleksi akan muncul di sini segera setelah verifikasi selesai.
                        </Text>
                        <TouchableOpacity
                            style={styles.refreshButton}
                            onPress={() => setActiveTab('verification')}
                        >
                            <Text style={styles.refreshButtonText}>Cek Status Verifikasi</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 24,
        borderWidth: 1,
        borderColor: '#F1F5F9',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 15,
        elevation: 3,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
        marginBottom: 32,
    },
    headerIcon: {
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: '#EEF2FF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: '#1E293B',
        letterSpacing: -0.5,
    },
    headerSubtitle: {
        fontSize: 12,
        color: '#64748B',
        marginTop: 2,
    },
    successContent: {
        alignItems: 'center',
    },
    congratsLabel: {
        backgroundColor: '#F0FDF4',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#BBF7D0',
        marginBottom: 16,
    },
    congratsLabelText: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#16A34A',
        letterSpacing: 1,
    },
    statusMainText: {
        fontSize: 24,
        fontWeight: '800',
        color: '#1E293B',
        textAlign: 'center',
        marginBottom: 8,
    },
    statusSubText: {
        fontSize: 14,
        color: '#475569',
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 24,
    },
    boldText: {
        fontWeight: 'bold',
        color: '#1E293B',
    },
    resultDetails: {
        width: '100%',
        backgroundColor: '#F8FAFC',
        borderRadius: 20,
        padding: 20,
        gap: 16,
        marginBottom: 32,
    },
    detailRow: {
        flexDirection: 'row',
        gap: 14,
        alignItems: 'center',
    },
    detailLabel: {
        fontSize: 10,
        fontWeight: '700',
        color: '#94A3B8',
        letterSpacing: 0.5,
    },
    detailValue: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1E293B',
        marginTop: 2,
    },
    actionButton: {
        flexDirection: 'row',
        backgroundColor: '#1E293B',
        width: '100%',
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
    },
    actionButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
    pendingContent: {
        alignItems: 'center',
        paddingVertical: 20,
    },
    pendingIconBox: {
        marginBottom: 20,
    },
    pendingTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1E293B',
        marginBottom: 8,
    },
    pendingDesc: {
        fontSize: 14,
        color: '#64748B',
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 24,
    },
    refreshButton: {
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 12,
        borderWidth: 1.5,
        borderColor: '#E2E8F0',
    },
    refreshButtonText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#475569',
    }
});
