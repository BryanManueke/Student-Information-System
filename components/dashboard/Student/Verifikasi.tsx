import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface VerifikasiProps {
    admissionData: any;
    setActiveTab: (tab: string) => void;
}

export default function Verifikasi({ admissionData, setActiveTab }: VerifikasiProps) {
    const status = admissionData?.registration_status || 'Draft';

    const getStatusConfig = () => {
        switch (status) {
            case 'Draft':
                return {
                    icon: 'document-text-outline',
                    color: '#64748B',
                    bg: '#F8FAFC',
                    title: 'Lengkapi Berkas',
                    desc: 'Pendaftaran Anda belum dikirim. Silakan lengkapi biodata dan dokumen di tab Profil.',
                    step: 1
                };
            case 'Pending Verification':
                return {
                    icon: 'time-outline',
                    color: '#D97706',
                    bg: '#FFFBEB',
                    title: 'Menunggu Verifikasi',
                    desc: 'Berkas telah diterima dan sedang diperiksa oleh tim admisi. Mohon tunggu 1-2 hari kerja.',
                    step: 2
                };
            case 'Accepted':
                return {
                    icon: 'checkmark-circle-outline',
                    color: '#16A34A',
                    bg: '#F0FDF4',
                    title: 'Verifikasi Berhasil',
                    desc: 'Selamat! Dokumen Anda telah diverifikasi dan dinyatakan valid untuk tahap selanjutnya.',
                    step: 3
                };
            case 'Rejected':
                return {
                    icon: 'close-circle-outline',
                    color: '#DC2626',
                    bg: '#FEF2F2',
                    title: 'Verifikasi Ditolak',
                    desc: 'Terdapat dokumen yang kurang sesuai. Silakan hubungi admin atau perbaiki biodata Anda.',
                    step: 0
                };
            default:
                return {
                    icon: 'help-circle-outline',
                    color: '#64748B',
                    bg: '#F8FAFC',
                    title: 'Status Tidak Diketahui',
                    desc: 'Silakan hubungi administrator.',
                    step: 0
                };
        }
    };

    const config = getStatusConfig();

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                {/* Status Indicator */}
                <View style={[styles.statusHeader, { backgroundColor: config.bg }]}>
                    <Ionicons name={config.icon as any} size={32} color={config.color} />
                    <View>
                        <Text style={[styles.statusTitle, { color: config.color }]}>{config.title}</Text>
                        <Text style={styles.statusBadge}>Status: {status}</Text>
                    </View>
                </View>

                {/* Progress Visual */}
                <View style={styles.progressContainer}>
                    <View style={styles.progressTrack} />
                    <View style={[styles.progressActive, { width: `${(config.step / 3) * 100}%` }]} />

                    <View style={styles.stepNodes}>
                        {[1, 2, 3].map((s) => (
                            <View
                                key={s}
                                style={[
                                    styles.node,
                                    config.step >= s && styles.nodeActive
                                ]}
                            />
                        ))}
                    </View>
                </View>

                {/* Main Content */}
                <View style={styles.content}>
                    <Text style={styles.descriptionText}>{config.desc}</Text>

                    {status === 'Draft' && (
                        <TouchableOpacity
                            style={styles.outlineButton}
                            onPress={() => setActiveTab('profile')}
                        >
                            <Text style={styles.outlineButtonText}>Lengkapi Profil</Text>
                            <Ionicons name="person-outline" size={16} color="#1E293B" />
                        </TouchableOpacity>
                    )}

                    {status === 'Accepted' && (
                        <TouchableOpacity
                            style={styles.primaryButton}
                            onPress={() => setActiveTab('result')}
                        >
                            <Text style={styles.primaryButtonText}>Lihat Hasil Seleksi</Text>
                            <Ionicons name="chevron-forward" size={20} color="#FFF" />
                        </TouchableOpacity>
                    )}
                </View>

                {/* Help Section */}
                <View style={styles.helpBox}>
                    <Text style={styles.helpTitle}>Butuh Bantuan?</Text>
                    <Text style={styles.helpDesc}>Anda dapat menghubungi helpdesk jika mengalami kendala verifikasi.</Text>
                </View>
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
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#F1F5F9',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 15,
        elevation: 3,
    },
    statusHeader: {
        padding: 24,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    statusTitle: {
        fontSize: 18,
        fontWeight: '800',
        letterSpacing: -0.5,
    },
    statusBadge: {
        fontSize: 11,
        color: '#64748B',
        textTransform: 'uppercase',
        fontWeight: '600',
        marginTop: 2,
    },
    progressContainer: {
        marginHorizontal: 24,
        height: 30,
        justifyContent: 'center',
        position: 'relative',
        marginBottom: 8,
    },
    progressTrack: {
        height: 4,
        backgroundColor: '#E2E8F0',
        borderRadius: 2,
    },
    progressActive: {
        position: 'absolute',
        height: 4,
        backgroundColor: '#3B82F6',
        borderRadius: 2,
        left: 0,
    },
    stepNodes: {
        position: 'absolute',
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: -2,
    },
    node: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: '#E2E8F0',
        borderWidth: 2,
        borderColor: '#FFFFFF',
    },
    nodeActive: {
        backgroundColor: '#3B82F6',
    },
    content: {
        padding: 24,
        paddingTop: 12,
    },
    descriptionText: {
        fontSize: 14,
        color: '#475569',
        lineHeight: 22,
        marginBottom: 24,
    },
    primaryButton: {
        flexDirection: 'row',
        backgroundColor: '#1E293B',
        paddingVertical: 14,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
    outlineButton: {
        flexDirection: 'row',
        borderWidth: 1.5,
        borderColor: '#E2E8F0',
        paddingVertical: 14,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
    },
    outlineButtonText: {
        color: '#1E293B',
        fontSize: 15,
        fontWeight: '700',
    },
    helpBox: {
        backgroundColor: '#F8FAFC',
        padding: 20,
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
    },
    helpTitle: {
        fontSize: 13,
        fontWeight: 'bold',
        color: '#475569',
        marginBottom: 4,
    },
    helpDesc: {
        fontSize: 12,
        color: '#94A3B8',
        lineHeight: 18,
    }
});
