import { Ionicons } from '@expo/vector-icons';
import { useMutation, useQuery } from 'convex/react';
import React, { useState } from 'react';
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { api } from '../../../convex/_generated/api';

// Import Admin Components
import AdminPembayaran from './AdminPembayaran';
import Mahasiswa from './Mahasiswa';
import Ringkasan from './Ringkasan';
import Verifikasi from './Verifikasi';

export type FilterStatus = 'All' | 'Pending Verification' | 'Submitted' | 'Accepted' | 'Rejected';

export default function AdminView() {
    const [activeTab, setActiveTab] = useState('overview');
    const [activeFilter, setActiveFilter] = useState<FilterStatus>('All');

    // Data Fetching
    const stats = useQuery(api.teachers.getStats);
    const allAdmissions = useQuery(api.teachers.listAllAdmissions);
    const students = useQuery(api.teachers.listStudents);

    // Mutations
    const updateAdmission = useMutation(api.teachers.updateAdmissionStatus);

    const [processingId, setProcessingId] = useState<string | null>(null);

    const handleStatusUpdate = async (id: any, status: "Accepted" | "Rejected" | "Pending Verification") => {
        setProcessingId(id);
        try {
            await updateAdmission({ id: id as any, status });
            Alert.alert('Berhasil', `Status pendaftaran telah diperbarui menjadi ${status}.`);
        } catch (err: any) {
            Alert.alert('Gagal', err.message || 'Terjadi kesalahan.');
        } finally {
            setProcessingId(null);
        }
    };

    const navigateWithFilter = (tab: string, filter: FilterStatus) => {
        setActiveFilter(filter);
        setActiveTab(tab);
    };

    const NavItem = ({ icon, text, id }: { icon: any, text: string, id: string }) => (
        <TouchableOpacity
            style={[styles.navItem, activeTab === id && styles.navItemActive]}
            onPress={() => setActiveTab(id)}
        >
            <View style={[styles.navIcon, activeTab === id && styles.navIconActive]}>
                <Ionicons name={icon} size={20} color={activeTab === id ? '#FFFFFF' : '#64748B'} />
            </View>
            <Text style={[styles.navText, activeTab === id && styles.navTextActive]}>{text}</Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            {/* Header Area */}
            <View style={styles.headerArea}>
                <Text style={styles.headerTitle}>System Admin Dashboard</Text>
                <Text style={styles.headerSubtitle}>Manajemen Pendaftaran Mahasiswa Baru 2026</Text>
            </View>

            {/* Sidebar-like Navigation (Horizontal for Mobile/Tablet) */}
            <View style={styles.tabContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabScroll}>
                    <NavItem icon="analytics-outline" text="Ringkasan" id="overview" />
                    <NavItem icon="shield-checkmark-outline" text="Validasi Berkas" id="verification" />
                    <NavItem icon="people-outline" text="Mahasiswa" id="students" />
                    <NavItem icon="card-outline" text="Pembayaran" id="payments" />
                </ScrollView>
            </View>

            <ScrollView
                style={styles.content}
                contentContainerStyle={styles.contentScroll}
                showsVerticalScrollIndicator={false}
            >
                {activeTab === 'overview' && (
                    <Ringkasan
                        stats={stats}
                        setActiveTab={setActiveTab}
                        navigateWithFilter={navigateWithFilter}
                    />
                )}

                {activeTab === 'verification' && (
                    <Verifikasi
                        allAdmissions={allAdmissions}
                        handleStatusUpdate={handleStatusUpdate}
                        processingId={processingId}
                        activeFilter={activeFilter}
                        setActiveFilter={setActiveFilter}
                    />
                )}

                {activeTab === 'students' && <Mahasiswa students={students} />}

                {activeTab === 'payments' && <AdminPembayaran admissions={allAdmissions} />}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F8FAFC',
    },
    headerArea: {
        padding: 24,
        paddingBottom: 20,
        backgroundColor: '#FFFFFF',
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: '900',
        color: '#1E293B',
        letterSpacing: -0.8,
    },
    headerSubtitle: {
        fontSize: 13,
        color: '#64748B',
        marginTop: 4,
    },
    tabContainer: {
        backgroundColor: '#FFFFFF',
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    tabScroll: {
        paddingHorizontal: 16,
        paddingBottom: 16,
        gap: 12,
    },
    navItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 14,
        gap: 10,
        backgroundColor: '#F1F5F9',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    navItemActive: {
        backgroundColor: '#FFFFFF',
        borderColor: '#0F172A',
        borderWidth: 1.5,
    },
    navIcon: {
        width: 32,
        height: 32,
        borderRadius: 8,
        backgroundColor: '#E2E8F0',
        justifyContent: 'center',
        alignItems: 'center',
    },
    navIconActive: {
        backgroundColor: '#0F172A',
    },
    navText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#64748B',
    },
    navTextActive: {
        color: '#0F172A',
    },
    content: {
        flex: 1,
    },
    contentScroll: {
        padding: 20,
        paddingBottom: 40,
    },
    centeredContent: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 80,
    },
    comingSoonTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#475569',
        marginTop: 16,
    },
    comingSoonDesc: {
        fontSize: 14,
        color: '#94A3B8',
        textAlign: 'center',
        marginTop: 8,
        paddingHorizontal: 40,
        lineHeight: 20,
    }
});
