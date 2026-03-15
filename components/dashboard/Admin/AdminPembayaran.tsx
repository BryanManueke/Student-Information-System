import { Ionicons } from '@expo/vector-icons';
import { useMutation } from 'convex/react';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { api } from '../../../convex/_generated/api';

interface AdminPembayaranProps {
    admissions: any[] | undefined;
}

export default function AdminPembayaran({ admissions }: AdminPembayaranProps) {
    const [searchQuery, setSearchQuery] = useState('');
    const [processingEmail, setProcessingEmail] = useState<string | null>(null);

    // Mutation
    const confirmPayment = useMutation(api.teachers.confirmStudentPayment);

    // Filter only accepted students who need to pay
    const acceptedStudents = admissions?.filter(a => a.registration_status === 'Accepted') || [];

    const filteredPayments = acceptedStudents.filter(a =>
        a.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.study_program?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleConfirmPayment = async (email: string) => {
        Alert.alert(
            'Konfirmasi Pembayaran',
            'Apakah Anda yakin mahasiswa dengan email ' + email + ' sudah melakukan pembayaran?',
            [
                { text: 'Batal', style: 'cancel' },
                {
                    text: 'Ya, Konfirmasi',
                    onPress: async () => {
                        setProcessingEmail(email);
                        try {
                            await confirmPayment({ email });
                            Alert.alert('Berhasil', 'Pembayaran mahasiswa telah dikonfirmasi dan status diubah menjadi PAID.');
                        } catch (err: any) {
                            Alert.alert('Gagal', err.message || 'Gagal konfirmasi pembayaran.');
                        } finally {
                            setProcessingEmail(null);
                        }
                    }
                }
            ]
        );
    };

    const formatCurrency = (val: number) => {
        return "Rp " + val.toLocaleString('id-ID');
    };

    // Calculate dynamic fee based on major (logic from student Pembayaran component)
    const calculateFee = (admission: any) => {
        const major = admission.study_program || 'Sistem Informasi';
        const isAsrama = admission.residency_type === 'Asrama';

        const sksMap: Record<string, number> = {
            'Informatika': 15,
            'Sistem Informasi': 15,
            'Akuntansi': 14,
            'Ilmu Keperawatan': 14,
            'Manajemen': 14
        };

        const totalSKS = sksMap[major] || 10;
        const costPerSKS = 450000;
        const tuitionTotal = totalSKS * costPerSKS;
        const labFee = major === 'Ilmu Keperawatan' || major.includes('Komputer') || major === 'Informatika' ? 2000000 : 1000000;
        const residencyFee = isAsrama ? 4000000 : 0;

        return tuitionTotal + labFee + residencyFee;
    };

    const totalExpected = acceptedStudents.reduce((sum, a) => sum + calculateFee(a), 0);

    return (
        <View style={styles.container}>
            {/* Stats Summary */}
            <View style={styles.statsRow}>
                <View style={[styles.statCard, { backgroundColor: '#EEF2FF' }]}>
                    <Text style={[styles.statLabel, { color: '#4338CA' }]}>Menunggu Pembayaran</Text>
                    <Text style={[styles.statValue, { color: '#1E1B4B' }]}>{acceptedStudents.length}</Text>
                    <Text style={styles.statSubText}>Mahasiswa Baru</Text>
                </View>
                <View style={[styles.statCard, { backgroundColor: '#ECFDF5' }]}>
                    <Text style={[styles.statLabel, { color: '#059669' }]}>Estimasi Pendapatan</Text>
                    <Text style={[styles.statValue, { color: '#064E3B' }]}>{formatCurrency(totalExpected).replace('Rp ', '')}</Text>
                    <Text style={styles.statSubText}>Total dari Accepted admission</Text>
                </View>
            </View>

            {/* Search Bar */}
            <View style={styles.searchBar}>
                <Ionicons name="search-outline" size={18} color="#94A3B8" />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Cari nama mahasiswa..."
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    placeholderTextColor="#94A3B8"
                />
            </View>

            {/* Table Header */}
            <View style={styles.tableHeader}>
                <Text style={[styles.headerText, { flex: 2 }]}>Nama Mahasiswa</Text>
                <Text style={[styles.headerText, { flex: 1.5 }]}>Jurusan</Text>
                <Text style={[styles.headerText, { flex: 1.5, textAlign: 'right' }]}>Aksi & Tagihan</Text>
            </View>

            {admissions === undefined ? (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#0F172A" />
                </View>
            ) : filteredPayments.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <Ionicons name="card-outline" size={48} color="#CBD5E1" />
                    <Text style={styles.emptyTitle}>Belum Ada Tagihan Aktif</Text>
                    <Text style={styles.emptyDesc}>
                        {searchQuery
                            ? "Tidak ada hasil untuk pencarian ini."
                            : "Tagihan akan muncul setelah pendaftaran mahasiswa disetujui oleh admin."}
                    </Text>
                </View>
            ) : (
                <View style={styles.list}>
                    {filteredPayments.map((item, index) => (
                        <View key={item._id} style={[styles.row, index % 2 === 1 && styles.rowAlternate]}>
                            <View style={{ flex: 2 }}>
                                <Text style={styles.studentName} numberOfLines={1}>{item.full_name}</Text>
                                <Text style={styles.emailText}>{item.email}</Text>
                            </View>
                            <View style={{ flex: 1.5 }}>
                                <Text style={styles.majorText}>{item.study_program}</Text>
                                <View style={styles.residencyBadge}>
                                    <Text style={styles.residencyText}>{item.residency_type}</Text>
                                </View>
                            </View>
                            <View style={{ flex: 1.5, alignItems: 'flex-end' }}>
                                <Text style={styles.amountText}>{formatCurrency(calculateFee(item))}</Text>
                                <TouchableOpacity
                                    style={[styles.confirmBtn, processingEmail === item.email && styles.btnDisabled]}
                                    onPress={() => item.email && handleConfirmPayment(item.email)}
                                    disabled={processingEmail === item.email}
                                >
                                    {processingEmail === item.email ? (
                                        <ActivityIndicator size="small" color="#FFF" />
                                    ) : (
                                        <>
                                            <Ionicons name="checkmark-circle-outline" size={14} color="#FFF" />
                                            <Text style={styles.btnText}>Konfirmasi</Text>
                                        </>
                                    )}
                                </TouchableOpacity>
                            </View>
                        </View>
                    ))}
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    statsRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 20,
    },
    statCard: {
        flex: 1,
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(0,0,0,0.05)',
    },
    statLabel: {
        fontSize: 11,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        marginBottom: 4,
    },
    statValue: {
        fontSize: 20,
        fontWeight: '900',
    },
    statSubText: {
        fontSize: 10,
        color: '#64748B',
        marginTop: 2,
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        gap: 10,
        marginBottom: 16,
    },
    searchInput: {
        flex: 1,
        fontSize: 14,
        color: '#1E293B',
    },
    tableHeader: {
        flexDirection: 'row',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#F1F5F9',
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
    },
    headerText: {
        fontSize: 11,
        fontWeight: 'bold',
        color: '#64748B',
        textTransform: 'uppercase',
    },
    list: {
        backgroundColor: '#FFFFFF',
        borderBottomLeftRadius: 12,
        borderBottomRightRadius: 12,
        borderWidth: 1,
        borderTopWidth: 0,
        borderColor: '#E2E8F0',
        overflow: 'hidden',
    },
    row: {
        flexDirection: 'row',
        padding: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
        alignItems: 'center',
    },
    rowAlternate: {
        backgroundColor: '#F8FAFC',
    },
    studentName: {
        fontSize: 13,
        fontWeight: '700',
        color: '#1E293B',
    },
    emailText: {
        fontSize: 10,
        color: '#64748B',
        marginTop: 2,
    },
    majorText: {
        fontSize: 11,
        color: '#334155',
        fontWeight: '500',
    },
    residencyBadge: {
        alignSelf: 'flex-start',
        backgroundColor: '#EEF2FF',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
        marginTop: 4,
    },
    residencyText: {
        fontSize: 9,
        fontWeight: 'bold',
        color: '#4338CA',
    },
    amountText: {
        fontSize: 14,
        fontWeight: '900',
        color: '#1E293B',
        marginBottom: 6,
    },
    confirmBtn: {
        flexDirection: 'row',
        backgroundColor: '#0F172A',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: 8,
        alignItems: 'center',
        gap: 6,
    },
    btnDisabled: {
        opacity: 0.6,
    },
    btnText: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#FFFFFF',
    },
    loadingContainer: {
        padding: 40,
        alignItems: 'center',
    },
    emptyContainer: {
        alignItems: 'center',
        padding: 40,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    emptyTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#475569',
        marginTop: 12,
    },
    emptyDesc: {
        fontSize: 13,
        color: '#94A3B8',
        textAlign: 'center',
        marginTop: 4,
        lineHeight: 18,
    }
});
