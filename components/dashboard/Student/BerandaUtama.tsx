import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface BerandaUtamaProps {
    displayName: string;
    isProfileComplete: boolean;
    admissionData: any;
    setActiveTab: (tab: string) => void;
}

export default function BerandaUtama({ displayName, isProfileComplete, admissionData, setActiveTab }: BerandaUtamaProps) {
    return (
        <View style={styles.dashboardSection}>
            {/* Welcome Card */}
            <View style={styles.card}>
                <View style={styles.welcomeHeader}>
                    <Ionicons name="hand-left" size={24} color="#F59E0B" />
                    <Text style={styles.welcomeTitle}>Halo, {displayName}!</Text>
                </View>
                <Text style={styles.welcomeDescription}>
                    Selamat datang di portal Sistem Informasi Mahasiswa Universitas Klabat. Kami senang Anda bergabung bersama kami. Melalui portal ini, Anda dapat melengkapi proses pendaftaran dan memantau status seleksi Anda.
                </Text>

                {!isProfileComplete && (
                    <View style={styles.instructionBox}>
                        <Ionicons name="information-circle" size={20} color="#2563EB" style={{ marginTop: 2 }} />
                        <View style={styles.instructionText}>
                            <Text style={styles.instructionTitle}>Tindakan Diperlukan</Text>
                            <Text style={styles.instructionDesc}>
                                Anda belum melengkapi form biodata pendaftaran. Silakan menuju tab "Profil" untuk melengkapi data Anda agar kami dapat memproses registrasi Anda lebih lanjut.
                            </Text>
                        </View>
                    </View>
                )}

                {isProfileComplete && (
                    <View style={[styles.instructionBox, { backgroundColor: '#F0FDF4', borderColor: '#BBF7D0' }]}>
                        <Ionicons name="checkmark-circle" size={20} color="#16A34A" style={{ marginTop: 2 }} />
                        <View style={styles.instructionText}>
                            <Text style={[styles.instructionTitle, { color: '#166534' }]}>Biodata Tersimpan</Text>
                            <Text style={[styles.instructionDesc, { color: '#15803D' }]}>
                                Terima kasih telah melengkapi data pendaftaran. Mohon cek status secara berkala untuk mengetahui perkembangan validasi dokumen Anda oleh pihak kampus.
                            </Text>
                        </View>
                    </View>
                )}
            </View>

            {/* Status Tracker Card Vertical Edit */}
            <View style={styles.card}>
                <Text style={styles.cardTitle}>Status Pendaftaran Anda</Text>

                <View style={styles.verticalTracker}>
                    {/* Step 1 */}
                    <View style={styles.trackerRow}>
                        <Ionicons name="checkmark-circle" size={26} color="#16A34A" />
                        <Text style={[styles.trackerRowText, { color: '#1E293B', fontWeight: 'bold' }]}>Buat Akun</Text>
                    </View>

                    {/* Step 2 */}
                    <TouchableOpacity style={styles.trackerRow} onPress={() => setActiveTab('profile')} activeOpacity={0.7}>
                        <Ionicons name={isProfileComplete ? "checkmark-circle" : "radio-button-off"} size={26} color={isProfileComplete ? "#16A34A" : "#94A3B8"} />
                        <Text style={[styles.trackerRowText, isProfileComplete && { color: '#1E293B', fontWeight: 'bold' }]}>Isi Biodata</Text>
                    </TouchableOpacity>

                    {/* Step 3 */}
                    <View style={styles.trackerRow}>
                        <Ionicons name={admissionData?.registration_status === 'Pending Verification' || admissionData?.registration_status === 'Accepted' ? "checkmark-circle" : "radio-button-off"} size={26} color={admissionData?.registration_status === 'Pending Verification' || admissionData?.registration_status === 'Accepted' ? "#16A34A" : "#94A3B8"} />
                        <Text style={[styles.trackerRowText, (admissionData?.registration_status === 'Pending Verification' || admissionData?.registration_status === 'Accepted') && { color: '#1E293B', fontWeight: 'bold' }]}>Verifikasi</Text>
                    </View>

                    {/* Step 4 */}
                    <TouchableOpacity style={styles.trackerRow} onPress={() => setActiveTab('result')} activeOpacity={0.7}>
                        <Ionicons name={admissionData?.registration_status === 'Accepted' ? "checkmark-circle" : "radio-button-off"} size={26} color={admissionData?.registration_status === 'Accepted' ? "#16A34A" : "#94A3B8"} />
                        <Text style={[styles.trackerRowText, admissionData?.registration_status === 'Accepted' && { color: '#1E293B', fontWeight: 'bold' }]}>Hasil</Text>
                    </TouchableOpacity>
                </View>

                {admissionData?.registration_status === 'Pending Verification' && (
                    <View style={styles.statusAlert}>
                        <Text style={styles.statusAlertText}>
                            Status Anda sedang {admissionData.registration_status}. Mohon menunggu verifikator memvalidasi dokumen Anda.
                        </Text>
                    </View>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    dashboardSection: {
        gap: 16,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 3,
    },
    welcomeHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 12,
    },
    welcomeTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#1E293B',
    },
    welcomeDescription: {
        fontSize: 14,
        color: '#475569',
        lineHeight: 22,
        marginBottom: 16,
    },
    instructionBox: {
        flexDirection: 'row',
        backgroundColor: '#EFF6FF',
        borderWidth: 1,
        borderColor: '#BFDBFE',
        borderRadius: 12,
        padding: 12,
        gap: 10,
    },
    instructionText: {
        flex: 1,
    },
    instructionTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#1E40AF',
        marginBottom: 2,
    },
    instructionDesc: {
        fontSize: 13,
        color: '#1E40AF',
        lineHeight: 18,
    },
    cardTitle: {
        fontSize: 17,
        fontWeight: 'bold',
        color: '#1E293B',
        marginBottom: 20,
    },
    verticalTracker: {
        gap: 16,
        paddingLeft: 4,
    },
    trackerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 14,
    },
    trackerRowText: {
        fontSize: 15,
        color: '#64748B',
    },
    statusAlert: {
        marginTop: 20,
        padding: 12,
        backgroundColor: '#FFFBEB',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#FDE68A',
    },
    statusAlertText: {
        color: '#D97706',
        fontSize: 13,
        textAlign: 'center',
        lineHeight: 20,
    },
});
