import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ActivityIndicator, Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface MahasiswaProps {
    students: any[] | undefined;
}

export default function Mahasiswa({ students }: MahasiswaProps) {
    const [selectedStudent, setSelectedStudent] = useState<any | null>(null);

    const renderDetailItem = (label: string, value: string, icon: any) => (
        <View style={styles.detailItem}>
            <View style={styles.detailIconBox}>
                <Ionicons name={icon} size={16} color="#64748B" />
            </View>
            <View>
                <Text style={styles.detailLabel}>{label}</Text>
                <Text style={styles.detailValue}>{value || '-'}</Text>
            </View>
        </View>
    );

    const [searchQuery, setSearchQuery] = useState('');

    const filteredStudents = students?.filter(student =>
        student.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.nim.includes(searchQuery) ||
        student.major.toLowerCase().includes(searchQuery.toLowerCase())
    ) || [];

    return (
        <View style={styles.container}>
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Direktori Mahasiswa Aktif</Text>
                <View style={[styles.countBadge, { backgroundColor: '#DBEAFE' }]}>
                    <Text style={[styles.countText, { color: '#1E40AF' }]}>{filteredStudents.length} Total</Text>
                </View>
            </View>

            <View style={styles.searchBar}>
                <Ionicons name="search-outline" size={18} color="#94A3B8" />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Cari nama atau NIM mahasiswa..."
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    placeholderTextColor="#94A3B8"
                />
                {searchQuery.length > 0 && (
                    <TouchableOpacity onPress={() => setSearchQuery('')}>
                        <Ionicons name="close-circle" size={18} color="#CBD5E1" />
                    </TouchableOpacity>
                )}
            </View>

            {students === undefined ? (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#0F172A" />
                </View>
            ) : filteredStudents.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <View style={styles.emptyIconBox}>
                        <Ionicons name="people-outline" size={48} color="#94A3B8" />
                    </View>
                    <Text style={styles.emptyTitle}>
                        {searchQuery ? "Tidak Ditemukan" : "Belum Ada Mahasiswa"}
                    </Text>
                    <Text style={styles.emptyText}>
                        {searchQuery
                            ? `Pencarian "${searchQuery}" tidak membuahkan hasil.`
                            : "Daftar ini akan terisi setelah pendaftaran divalidasi dan disetujui."}
                    </Text>
                </View>
            ) : (
                <View style={styles.studentList}>
                    {filteredStudents.map((item) => (
                        <TouchableOpacity
                            key={item._id}
                            style={styles.studentCard}
                            activeOpacity={0.7}
                            onPress={() => setSelectedStudent(item)}
                        >
                            <View style={styles.avatarBox}>
                                <Text style={styles.avatarText}>{item.fullName.charAt(0)}</Text>
                            </View>
                            <View style={styles.studentInfo}>
                                <Text style={styles.studentName}>{item.fullName}</Text>
                                <View style={styles.idRow}>
                                    <Text style={styles.studentId}>NIM: {item.nim}</Text>
                                    <View style={styles.dot} />
                                    <Text style={styles.studentMajor}>{item.major}</Text>
                                </View>
                                <View style={styles.statusRow}>
                                    <View style={[styles.statusIndicator, { backgroundColor: '#10B981' }]} />
                                    <Text style={styles.statusText}>Terdaftar Aktif</Text>
                                </View>
                            </View>
                            <View style={styles.actionBtn}>
                                <Ionicons name="chevron-forward" size={18} color="#94A3B8" />
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>
            )}

            {/* Student Detail Modal */}
            <Modal
                visible={!!selectedStudent}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setSelectedStudent(null)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContainer}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Detail Mahasiswa</Text>
                            <TouchableOpacity onPress={() => setSelectedStudent(null)}>
                                <Ionicons name="close-circle" size={32} color="#CBD5E1" />
                            </TouchableOpacity>
                        </View>

                        <ScrollView style={styles.modalScroll} showsVerticalScrollIndicator={false}>
                            {selectedStudent && (
                                <>
                                    <View style={styles.studentProfileSummary}>
                                        <View style={styles.avatarLarge}>
                                            <Text style={styles.avatarLargeText}>{selectedStudent.fullName.charAt(0)}</Text>
                                        </View>
                                        <Text style={styles.modalName}>{selectedStudent.fullName}</Text>
                                        <Text style={styles.modalId}>NIM: {selectedStudent.nim}</Text>
                                    </View>

                                    <View style={styles.detailSection}>
                                        <Text style={styles.sectionSubTitle}>Data Akademik</Text>
                                        <View style={styles.detailGrid}>
                                            {renderDetailItem("Program Studi", selectedStudent.major, "school-outline")}
                                            {renderDetailItem("Tahun Masuk", selectedStudent.enrollmentYear.toString(), "calendar-outline")}
                                            {renderDetailItem("Status Akun", selectedStudent.status, "shield-checkmark-outline")}
                                        </View>
                                    </View>

                                    <View style={styles.detailSection}>
                                        <Text style={styles.sectionSubTitle}>Kontak & Alamat</Text>
                                        <View style={styles.detailGrid}>
                                            {renderDetailItem("Nomor Telepon", selectedStudent.phone, "call-outline")}
                                            {renderDetailItem("Alamat Lengkap", selectedStudent.address, "location-outline")}
                                        </View>
                                    </View>

                                    <TouchableOpacity
                                        style={styles.closeBtn}
                                        onPress={() => setSelectedStudent(null)}
                                    >
                                        <Text style={styles.closeBtnText}>Tutup Profil</Text>
                                    </TouchableOpacity>
                                </>
                            )}
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '900',
        color: '#1E293B',
    },
    countBadge: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    countText: {
        fontSize: 12,
        fontWeight: 'bold',
    },
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 12,
        gap: 12,
        marginBottom: 24,
    },
    searchInput: {
        flex: 1,
        fontSize: 14,
        color: '#1E293B',
        padding: 0, // Remove default padding for better alignment
    },
    loadingContainer: {
        padding: 40,
        alignItems: 'center',
    },
    emptyContainer: {
        alignItems: 'center',
        padding: 40,
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    emptyIconBox: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#F8FAFC',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    emptyTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1E293B',
    },
    emptyText: {
        fontSize: 14,
        color: '#64748B',
        textAlign: 'center',
        marginTop: 8,
        lineHeight: 20,
    },
    studentList: {
        gap: 12,
    },
    studentCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        gap: 16,
    },
    avatarBox: {
        width: 54,
        height: 54,
        borderRadius: 18,
        backgroundColor: '#0F172A',
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        color: '#FFFFFF',
        fontWeight: '900',
        fontSize: 22,
    },
    studentInfo: {
        flex: 1,
    },
    studentName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1E293B',
    },
    idRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 4,
    },
    studentId: {
        fontSize: 13,
        color: '#64748B',
    },
    dot: {
        width: 3,
        height: 3,
        borderRadius: 2,
        backgroundColor: '#CBD5E1',
        marginHorizontal: 8,
    },
    studentMajor: {
        fontSize: 13,
        color: '#2563EB',
        fontWeight: '600',
    },
    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginTop: 8,
    },
    statusIndicator: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#10B981',
    },
    actionBtn: {
        padding: 4,
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContainer: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        height: '85%',
        padding: 24,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: '900',
        color: '#1E293B',
    },
    modalScroll: {
        flex: 1,
    },
    studentProfileSummary: {
        alignItems: 'center',
        marginBottom: 32,
    },
    avatarLarge: {
        width: 80,
        height: 80,
        borderRadius: 24,
        backgroundColor: '#0F172A',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    avatarLargeText: {
        fontSize: 32,
        fontWeight: '900',
        color: '#FFFFFF',
    },
    modalName: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#1E293B',
    },
    modalId: {
        fontSize: 14,
        color: '#64748B',
        marginTop: 4,
    },
    detailSection: {
        marginBottom: 24,
    },
    sectionSubTitle: {
        fontSize: 13,
        fontWeight: '800',
        color: '#94A3B8',
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: 16,
    },
    detailGrid: {
        backgroundColor: '#F8FAFC',
        borderRadius: 20,
        padding: 16,
        gap: 16,
    },
    detailItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    detailIconBox: {
        width: 32,
        height: 32,
        borderRadius: 10,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    detailLabel: {
        fontSize: 11,
        color: '#64748B',
    },
    detailValue: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1E293B',
        marginTop: 1,
    },
    closeBtn: {
        backgroundColor: '#F1F5F9',
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
        marginTop: 10,
        marginBottom: 40,
    },
    closeBtnText: {
        color: '#475569',
        fontWeight: 'bold',
        fontSize: 15,
    }
});
