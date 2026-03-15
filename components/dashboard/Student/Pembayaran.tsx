import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface PembayaranProps {
    admissionData: any;
    setActiveTab: (tab: string) => void;
}

export default function Pembayaran({ admissionData, setActiveTab }: PembayaranProps) {
    const isAsrama = admissionData?.residency_type === 'Asrama';
    const major = admissionData?.study_program || 'Sistem Informasi';

    // Same course data as in Jadwal.tsx for consistency
    const majorCourses: Record<string, any[]> = {
        'Informatika': [
            { code: 'IF111', name: 'Algoritma & Pemrograman', sks: 4 },
            { code: 'IF112', name: 'Logika Matematika', sks: 3 },
            { code: 'IF113', name: 'Struktur Data', sks: 4 },
            { code: 'MKU01', name: 'Pendidikan Agama', sks: 2 },
            { code: 'IF114', name: 'Bahasa Inggris Teknik', sks: 2 }
        ],
        'Sistem Informasi': [
            { code: 'IS112', name: 'Manajemen Proses Bisnis', sks: 3 },
            { code: 'IS113', name: 'Pemrograman Komputer Dasar', sks: 4 },
            { code: 'IS111', name: 'Dasar Infrastruktur IT', sks: 3 },
            { code: 'FILG1', name: 'Teladan Kehidupan I', sks: 2 },
            { code: 'COPS1', name: 'Keterampilan Komputer Dasar', sks: 3 }
        ],
        'Akuntansi': [
            { code: 'AK101', name: 'Pengantar Akuntansi I', sks: 3 },
            { code: 'AK102', name: 'Matematika Ekonomi', sks: 3 },
            { code: 'AK103', name: 'Pengantar Bisnis', sks: 3 },
            { code: 'MKU02', name: 'Pancasila', sks: 2 },
            { code: 'AK104', name: 'Ekonomi Mikro', sks: 3 }
        ],
        'Ilmu Keperawatan': [
            { code: 'NS101', name: 'Anatomi & Fisiologi I', sks: 4 },
            { code: 'NS102', name: 'Konsep Dasar Keperawatan', sks: 3 },
            { code: 'NS103', name: 'Biokimia Keperawatan', sks: 3 },
            { code: 'NS104', name: 'Komunikasi Terapeutik', sks: 2 },
            { code: 'NS105', name: 'Praktikum Dasar Kependudukan', sks: 2 }
        ],
        'Manajemen': [
            { code: 'MN101', name: 'Pengantar Manajemen', sks: 3 },
            { code: 'MN102', name: 'Pemasaran Dasar', sks: 3 },
            { code: 'MN103', name: 'Statistika Bisnis', sks: 3 },
            { code: 'MN104', name: 'Perilaku Organisasi', sks: 3 },
            { code: 'MN105', name: 'Etika Bisnis', sks: 2 }
        ]
    };

    const genericCourses = [
        { code: 'MKU001', name: 'Bahasa Indonesia', sks: 2 },
        { code: 'MKU002', name: 'Pendidikan Kewarganegaraan', sks: 2 },
        { code: 'MKU003', name: 'Bahasa Inggris Umum', sks: 2 },
        { code: 'MKU004', name: 'Filsafat Ilmu', sks: 2 },
        { code: 'MKU005', name: 'Etika Kristen', sks: 2 }
    ];

    const courses = majorCourses[major] || genericCourses;

    const totalSKS = courses.reduce((sum, item) => sum + item.sks, 0);
    const costPerSKS = 450000;
    const tuitionTotal = totalSKS * costPerSKS;
    const labFee = major === 'Ilmu Keperawatan' || major.includes('Komputer') || major === 'Informatika' ? 2000000 : 1000000;
    const residencyFee = isAsrama ? 4000000 : 0;
    const totalAmount = tuitionTotal + labFee + residencyFee;

    const formatCurrency = (val: number) => {
        return "Rp " + val.toLocaleString('id-ID');
    };

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <View style={styles.mainCard}>
                {/* Header Section */}
                <View style={styles.headerSection}>
                    <View style={styles.headerInfo}>
                        <Text style={styles.headerTitle}>Rincian Pembayaran</Text>
                        <Text style={styles.headerSubtitle}>Semester Ganjil 2026/2027</Text>
                    </View>
                    <View style={styles.statusBadge}>
                        <Text style={[styles.statusText, { color: '#B45309' }]}>Menunggu Pembayaran</Text>
                    </View>
                </View>

                {/* Residency Info */}
                <View style={styles.infoBox}>
                    <Ionicons name="information-circle-outline" size={20} color="#6366F1" />
                    <Text style={styles.infoText}>
                        Mahasiswa : <Text style={styles.boldText}>{admissionData?.residency_type || 'Regular'}</Text>
                        {isAsrama && <Text> ({admissionData?.dorm_name})</Text>}
                    </Text>
                </View>

                {/* Tuition Breakdown */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Biaya Perkuliahan (Variable)</Text>
                    <View style={styles.table}>
                        <View style={styles.tableHeader}>
                            <Text style={[styles.tableHeaderText, { flex: 2 }]}>Mata Kuliah</Text>
                            <Text style={[styles.tableHeaderText, { flex: 0.5, textAlign: 'center' }]}>SKS</Text>
                            <Text style={[styles.tableHeaderText, { flex: 1.5, textAlign: 'right' }]}>Subtotal</Text>
                        </View>
                        {courses.map((c, i) => (
                            <View key={c.code} style={styles.tableRow}>
                                <Text style={[styles.tableCellText, { flex: 2 }]} numberOfLines={1}>{c.name}</Text>
                                <Text style={[styles.tableCellText, { flex: 0.5, textAlign: 'center' }]}>{c.sks}</Text>
                                <Text style={[styles.tableCellText, { flex: 1.5, textAlign: 'right' }]}>{formatCurrency(c.sks * costPerSKS)}</Text>
                            </View>
                        ))}
                        <View style={styles.subtotalRow}>
                            <Text style={styles.subtotalLabel}>Total SKS: {totalSKS}</Text>
                            <Text style={styles.subtotalValue}>{formatCurrency(tuitionTotal)}</Text>
                        </View>
                    </View>
                </View>

                {/* Fixed Fees */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Biaya Fasilitas & Lainnya</Text>
                    <View style={styles.plainRow}>
                        <Text style={styles.plainLabel}>Biaya Laboratorium & IT</Text>
                        <Text style={styles.plainValue}>{formatCurrency(labFee)}</Text>
                    </View>
                    {isAsrama && (
                        <View style={styles.plainRow}>
                            <Text style={styles.plainLabel}>Biaya Asrama & Dining Hall</Text>
                            <Text style={styles.plainValue}>{formatCurrency(residencyFee)}</Text>
                        </View>
                    )}
                </View>

                {/* Grand Total */}
                <View style={styles.totalSection}>
                    <View style={styles.divider} />
                    <View style={styles.grandTotalContainer}>
                        <Text style={styles.grandTotalLabel}>TOTAL TAGIHAN</Text>
                        <Text style={styles.grandTotalValue}>{formatCurrency(totalAmount)}</Text>
                    </View>
                </View>

                {/* VA Info */}
                <View style={styles.vaCard}>
                    <Text style={styles.vaLabel}>NOMOR VIRTUAL ACCOUNT (BNI)</Text>
                    <View style={styles.vaNumberContainer}>
                        <Text style={styles.vaNumberText}>9881 2345 6000 789</Text>
                        <TouchableOpacity style={styles.copyBtn}>
                            <Ionicons name="copy-outline" size={16} color="#6366F1" />
                        </TouchableOpacity>
                    </View>
                    <Text style={styles.vaName}>A/N: {admissionData?.full_name?.toUpperCase() || 'MAHASISWA BARU'}</Text>
                </View>

                {/* Action Button */}
                <TouchableOpacity
                    style={styles.primaryButton}
                    onPress={() => setActiveTab('academic')}
                >
                    <Text style={styles.primaryButtonText}>Lihat Jadwal Kuliah</Text>
                    <Ionicons name="calendar-outline" size={20} color="#FFF" />
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FAFBFC',
    },
    mainCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 24,
        margin: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 15,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    headerSection: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 20,
    },
    headerInfo: {
        flex: 1,
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: '800',
        color: '#1E293B',
        letterSpacing: -0.5,
    },
    headerSubtitle: {
        fontSize: 13,
        color: '#64748B',
        marginTop: 2,
    },
    statusBadge: {
        backgroundColor: '#FEF3C7',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    statusText: {
        fontSize: 10,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    infoBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#EEF2FF',
        padding: 12,
        borderRadius: 12,
        gap: 8,
        marginBottom: 24,
    },
    infoText: {
        fontSize: 13,
        color: '#4338CA',
    },
    boldText: {
        fontWeight: 'bold',
    },
    section: {
        marginBottom: 24,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: '#475569',
        marginBottom: 12,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    table: {
        backgroundColor: '#F8FAFC',
        borderRadius: 12,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    tableHeader: {
        flexDirection: 'row',
        backgroundColor: '#F1F5F9',
        padding: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
    },
    tableHeaderText: {
        fontSize: 11,
        fontWeight: 'bold',
        color: '#64748B',
    },
    tableRow: {
        flexDirection: 'row',
        padding: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    tableCellText: {
        fontSize: 12,
        color: '#334155',
    },
    subtotalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        padding: 12,
        backgroundColor: '#FFFFFF',
    },
    subtotalLabel: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#64748B',
    },
    subtotalValue: {
        fontSize: 13,
        fontWeight: 'bold',
        color: '#1E293B',
    },
    plainRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 8,
    },
    plainLabel: {
        fontSize: 13,
        color: '#64748B',
    },
    plainValue: {
        fontSize: 13,
        fontWeight: '600',
        color: '#1E293B',
    },
    totalSection: {
        marginTop: 8,
        marginBottom: 24,
    },
    divider: {
        height: 1,
        backgroundColor: '#E2E8F0',
        marginBottom: 16,
    },
    grandTotalContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    grandTotalLabel: {
        fontSize: 14,
        fontWeight: '800',
        color: '#1E293B',
    },
    grandTotalValue: {
        fontSize: 22,
        fontWeight: '900',
        color: '#6366F1',
    },
    vaCard: {
        backgroundColor: '#F8FAFC',
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        marginBottom: 24,
    },
    vaLabel: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#94A3B8',
        marginBottom: 8,
        textAlign: 'center',
    },
    vaNumberContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 12,
        marginBottom: 4,
    },
    vaNumberText: {
        fontSize: 20,
        fontWeight: '800',
        color: '#1E293B',
        letterSpacing: 1,
    },
    copyBtn: {
        padding: 4,
    },
    vaName: {
        fontSize: 11,
        color: '#64748B',
        textAlign: 'center',
        fontWeight: '500',
    },
    primaryButton: {
        flexDirection: 'row',
        backgroundColor: '#1E293B',
        borderRadius: 16,
        paddingVertical: 16,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
});
