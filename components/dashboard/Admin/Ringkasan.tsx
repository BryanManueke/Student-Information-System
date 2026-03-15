import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { FilterStatus } from './AdminView';

interface RingkasanProps {
    stats: any;
    setActiveTab: (tab: string) => void;
    navigateWithFilter: (tab: string, filter: FilterStatus) => void;
}

export default function Ringkasan({ stats, setActiveTab, navigateWithFilter }: RingkasanProps) {
    const StatCard = ({ title, value, icon, color, subValue, onPress }: any) => (
        <TouchableOpacity
            style={styles.statCard}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <View style={[styles.iconBox, { backgroundColor: color + '15' }]}>
                <Ionicons name={icon} size={24} color={color} />
            </View>
            <View style={styles.statTextContent}>
                <Text style={styles.statValue}>{value ?? 0}</Text>
                <Text style={styles.statTitle}>{title}</Text>
                {subValue && <Text style={styles.statSubValue}>{subValue}</Text>}
            </View>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <Text style={styles.sectionHeader}>Statistik Pendaftaran</Text>
            <View style={styles.statsGrid}>
                <StatCard
                    title="Total Pendaftar"
                    value={stats?.totalAdmissions}
                    icon="people-outline"
                    color="#6366F1"
                    subValue="Semua status pendaftaran"
                    onPress={() => navigateWithFilter('verification', 'All')}
                />
                <StatCard
                    title="Menunggu Validasi"
                    value={stats?.pendingAdmissions}
                    icon="time-outline"
                    color="#F59E0B"
                    subValue="Perlu segera dicek"
                    onPress={() => navigateWithFilter('verification', 'Pending Verification')}
                />
                <StatCard
                    title="Pendaftar Baru (Draft)"
                    value={stats?.draftAdmissions}
                    icon="create-outline"
                    color="#6366F1"
                    subValue="Sedang mengisi data"
                    onPress={() => navigateWithFilter('verification', 'Submitted')}
                />
                <StatCard
                    title="Sudah Diterima"
                    value={stats?.acceptedAdmissions}
                    icon="checkmark-circle-outline"
                    color="#10B981"
                    subValue="Berhasil diregistrasi"
                    onPress={() => setActiveTab('students')}
                />
            </View>

            <Text style={[styles.sectionHeader, { marginTop: 12 }]}>Akses Cepat Admin</Text>
            <View style={styles.quickActions}>
                <TouchableOpacity style={styles.actionItem}>
                    <View style={styles.actionIcon}>
                        <Ionicons name="settings-outline" size={20} color="#0F172A" />
                    </View>
                    <Text style={styles.actionLabel}>Setelan Sistem</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionItem}>
                    <View style={styles.actionIcon}>
                        <Ionicons name="mail-outline" size={20} color="#0F172A" />
                    </View>
                    <Text style={styles.actionLabel}>Kirim Notifikasi</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionItem}>
                    <View style={styles.actionIcon}>
                        <Ionicons name="download-outline" size={20} color="#0F172A" />
                    </View>
                    <Text style={styles.actionLabel}>Laporan Excel</Text>
                </TouchableOpacity>
            </View>

            <TouchableOpacity
                style={[styles.infoBanner, { backgroundColor: '#EEF2FF' }]}
                onPress={() => setActiveTab('verification')}
                activeOpacity={0.8}
            >
                <Ionicons name="information-circle" size={20} color="#4338CA" />
                <Text style={styles.bannerText}>
                    Anda memiliki <Text style={{ fontWeight: 'bold' }}>{stats?.pendingAdmissions ?? 0} berkas</Text> yang belum divalidasi. Segera lakukan validasi agar mahasiswa dapat melanjutkan ke pembayaran.
                </Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: 20,
    },
    sectionHeader: {
        fontSize: 14,
        fontWeight: '900',
        color: '#94A3B8',
        textTransform: 'uppercase',
        letterSpacing: 1.2,
        marginBottom: 8,
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    statCard: {
        width: '48%',
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 20,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 2,
    },
    iconBox: {
        width: 48,
        height: 48,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    statTextContent: {
        gap: 2,
    },
    statValue: {
        fontSize: 24,
        fontWeight: '900',
        color: '#1E293B',
    },
    statTitle: {
        fontSize: 13,
        fontWeight: '600',
        color: '#64748B',
    },
    statSubValue: {
        fontSize: 11,
        color: '#94A3B8',
        marginTop: 4,
    },
    quickActions: {
        flexDirection: 'row',
        gap: 12,
    },
    actionItem: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 18,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#F1F5F9',
        gap: 8,
    },
    actionIcon: {
        width: 40,
        height: 40,
        backgroundColor: '#F8FAFC',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    actionLabel: {
        fontSize: 12,
        fontWeight: '700',
        color: '#1E293B',
        textAlign: 'center',
    },
    infoBanner: {
        padding: 16,
        borderRadius: 16,
        flexDirection: 'row',
        gap: 12,
        marginTop: 10,
        borderWidth: 1,
        borderColor: '#C7D2FE',
    },
    bannerText: {
        flex: 1,
        fontSize: 13,
        color: '#3730A3',
        lineHeight: 18,
    }
});
