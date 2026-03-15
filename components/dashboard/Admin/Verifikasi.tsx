import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ActivityIndicator, Image, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { FilterStatus } from './AdminView';

interface VerifikasiProps {
    allAdmissions: any[] | undefined;
    handleStatusUpdate: (id: string, status: "Accepted" | "Rejected" | "Pending Verification") => void;
    processingId: string | null;
    activeFilter: FilterStatus;
    setActiveFilter: (filter: FilterStatus) => void;
}

export default function Verifikasi({
    allAdmissions,
    handleStatusUpdate,
    processingId,
    activeFilter,
    setActiveFilter
}: VerifikasiProps) {
    const [selectedStudent, setSelectedStudent] = useState<any | null>(null);

    const filteredAdmissions = allAdmissions?.filter(a =>
        activeFilter === 'All' ? true : a.registration_status === activeFilter
    ) || [];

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

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Accepted': return '#10B981';
            case 'Pending Verification': return '#F59E0B';
            case 'Submitted': return '#6366F1';
            case 'Rejected': return '#EF4444';
            default: return '#94A3B8';
        }
    };

    const FilterTab = ({ label, id }: { label: string, id: FilterStatus }) => (
        <TouchableOpacity
            style={[styles.filterTab, activeFilter === id && styles.filterTabActive]}
            onPress={() => setActiveFilter(id)}
        >
            <Text style={[styles.filterTabText, activeFilter === id && styles.filterTabTextActive]}>{label}</Text>
        </TouchableOpacity>
    );

    return (
        <View style={styles.container}>
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Validasi & Pantauan Pendaftar</Text>
                <View style={styles.countBadge}>
                    <Text style={styles.countText}>{filteredAdmissions.length} Data</Text>
                </View>
            </View>

            {/* Status Filter */}
            <View style={styles.filterContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScroll}>
                    <FilterTab label="Semua" id="All" />
                    <FilterTab label="Verifikasi" id="Pending Verification" />
                    <FilterTab label="Draft/Baru" id="Submitted" />
                    <FilterTab label="Diterima" id="Accepted" />
                    <FilterTab label="Ditolak" id="Rejected" />
                </ScrollView>
            </View>

            {allAdmissions === undefined ? (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#0F172A" />
                    <Text style={styles.loadingText}>Memuat data pendaftaran...</Text>
                </View>
            ) : filteredAdmissions.length === 0 ? (
                <View style={styles.emptyContainer}>
                    <View style={styles.emptyIconBox}>
                        <Ionicons name="documents-outline" size={48} color="#94A3B8" />
                    </View>
                    <Text style={styles.emptyTitle}>Tidak ada data</Text>
                    <Text style={styles.emptyText}>Tidak ditemukan pendaftar dengan kriteria "{activeFilter}".</Text>
                </View>
            ) : (
                filteredAdmissions.map((item) => (
                    <TouchableOpacity
                        key={item._id}
                        style={styles.card}
                        activeOpacity={0.9}
                        onPress={() => setSelectedStudent(item)}
                    >
                        <View style={styles.cardMain}>
                            <View style={styles.avatarBox}>
                                <Text style={styles.avatarText}>{(item.full_name || 'M').charAt(0)}</Text>
                            </View>
                            <View style={styles.cardInfo}>
                                <View style={styles.nameRow}>
                                    <Text style={styles.nameText}>{item.full_name || 'No Name'}</Text>
                                    <View style={[styles.statusDot, { backgroundColor: getStatusColor(item.registration_status) }]} />
                                </View>
                                <Text style={styles.emailText}>{item.email}</Text>
                                <View style={styles.majorTag}>
                                    <Text style={styles.majorTagText}>{item.registration_status}</Text>
                                </View>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color="#CBD5E1" />
                        </View>

                        <View style={styles.cardFooter}>
                            <View style={styles.footerInfo}>
                                <Ionicons name="time-outline" size={14} color="#64748B" />
                                <Text style={styles.footerInfoText}>{new Date(item._creationTime).toLocaleDateString()}</Text>
                            </View>
                            <Text style={styles.viewDetailText}>Detail & Validasi</Text>
                        </View>
                    </TouchableOpacity>
                ))
            )}

            {/* Detail Modal for Validation */}
            <Modal
                visible={!!selectedStudent}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setSelectedStudent(null)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContainer}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Detail Pendaftaran</Text>
                            <TouchableOpacity onPress={() => setSelectedStudent(null)}>
                                <Ionicons name="close-circle" size={32} color="#CBD5E1" />
                            </TouchableOpacity>
                        </View>

                        <ScrollView style={styles.modalScroll} showsVerticalScrollIndicator={false}>
                            {selectedStudent && (
                                <>
                                    <View style={styles.studentProfileSummary}>
                                        <View style={styles.avatarLarge}>
                                            <Text style={styles.avatarLargeText}>{(selectedStudent.full_name || 'M').charAt(0)}</Text>
                                        </View>
                                        <Text style={styles.modalName}>{selectedStudent.full_name}</Text>
                                        <Text style={styles.modalEmail}>{selectedStudent.email}</Text>
                                        <View style={[styles.statusBadgeModal, { backgroundColor: getStatusColor(selectedStudent.registration_status) + '20' }]}>
                                            <Text style={[styles.statusBadgeText, { color: getStatusColor(selectedStudent.registration_status) }]}>
                                                {selectedStudent.registration_status}
                                            </Text>
                                        </View>
                                    </View>

                                    <View style={styles.detailSection}>
                                        <Text style={styles.sectionSubTitle}>Informasi Biodata</Text>
                                        <View style={styles.detailGrid}>
                                            {renderDetailItem("Jenis Kelamin", selectedStudent.gender, "person-outline")}
                                            {renderDetailItem("Fakultas", selectedStudent.faculty, "business-outline")}
                                            {renderDetailItem("Program Studi", selectedStudent.study_program, "school-outline")}
                                            {renderDetailItem("Asal Sekolah", selectedStudent.high_school, "school-outline")}
                                            {renderDetailItem("Alamat", selectedStudent.address, "location-outline")}
                                            {renderDetailItem("Phone", selectedStudent.phone_number, "call-outline")}
                                            {renderDetailItem("Pilihan Tinggal", selectedStudent.residency_type, "home-outline")}
                                            {selectedStudent.residency_type === 'Asrama' &&
                                                renderDetailItem("Nama Asrama", selectedStudent.dorm_name, "bed-outline")
                                            }
                                        </View>
                                    </View>

                                    <View style={styles.detailSection}>
                                        <Text style={styles.sectionSubTitle}>Dokumen Terlampir</Text>
                                        <View style={styles.docGrid}>
                                            <View style={styles.docItem}>
                                                <Text style={styles.docLabel}>Pas Foto</Text>
                                                {selectedStudent.passport_photo_url ? (
                                                    <Image source={{ uri: selectedStudent.passport_photo_url }} style={styles.docImage} />
                                                ) : <View style={styles.docEmpty}><Text>Belum Ada</Text></View>}
                                            </View>
                                            <View style={styles.docItem}>
                                                <Text style={styles.docLabel}>KTP/KK</Text>
                                                {selectedStudent.id_card_url ? (
                                                    <Image source={{ uri: selectedStudent.id_card_url }} style={styles.docImage} />
                                                ) : <View style={styles.docEmpty}><Text>Belum Ada</Text></View>}
                                            </View>
                                        </View>
                                    </View>

                                    <View style={[styles.detailSection, { marginBottom: 40 }]}>
                                        <Text style={styles.sectionSubTitle}>Keputusan Panitia Admisi</Text>
                                        {selectedStudent.registration_status !== 'Accepted' ? (
                                            <View style={styles.modalButtons}>
                                                <TouchableOpacity
                                                    style={[styles.modalButton, styles.rejectBtn]}
                                                    onPress={() => {
                                                        handleStatusUpdate(selectedStudent._id, "Rejected");
                                                        setSelectedStudent(null);
                                                    }}
                                                    disabled={processingId === selectedStudent._id}
                                                >
                                                    <Ionicons name="close-outline" size={20} color="#DC2626" />
                                                    <Text style={styles.rejectBtnText}>Tolak</Text>
                                                </TouchableOpacity>

                                                <TouchableOpacity
                                                    style={[styles.modalButton, styles.approveBtn]}
                                                    onPress={() => {
                                                        handleStatusUpdate(selectedStudent._id, "Accepted");
                                                        setSelectedStudent(null);
                                                    }}
                                                    disabled={processingId === selectedStudent._id}
                                                >
                                                    {processingId === selectedStudent._id ? (
                                                        <ActivityIndicator size="small" color="#FFF" />
                                                    ) : (
                                                        <>
                                                            <Ionicons name="checkmark-outline" size={20} color="#FFF" />
                                                            <Text style={styles.approveBtnText}>Setujui & Terbitkan NIM</Text>
                                                        </>
                                                    )}
                                                </TouchableOpacity>
                                            </View>
                                        ) : (
                                            <View style={styles.acceptedBanner}>
                                                <Ionicons name="checkmark-circle" size={24} color="#16A34A" />
                                                <Text style={styles.acceptedBannerText}>Mahasiswa ini sudah diterima secara resmi.</Text>
                                            </View>
                                        )}
                                    </View>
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
        backgroundColor: '#F1F5F9',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    countText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#475569',
    },
    filterContainer: {
        marginBottom: 24,
    },
    filterScroll: {
        gap: 8,
    },
    filterTab: {
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 12,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    filterTabActive: {
        backgroundColor: '#0F172A',
        borderColor: '#0F172A',
    },
    filterTabText: {
        fontSize: 13,
        fontWeight: '600',
        color: '#64748B',
    },
    filterTabTextActive: {
        color: '#FFFFFF',
    },
    loadingContainer: {
        padding: 40,
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 12,
        color: '#64748B',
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
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        marginBottom: 16,
        overflow: 'hidden',
    },
    cardMain: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        gap: 16,
    },
    avatarBox: {
        width: 50,
        height: 50,
        borderRadius: 15,
        backgroundColor: '#F1F5F9',
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        fontSize: 20,
        fontWeight: '900',
        color: '#475569',
    },
    cardInfo: {
        flex: 1,
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
    },
    nameText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#1E293B',
    },
    emailText: {
        fontSize: 13,
        color: '#64748B',
        marginTop: 2,
    },
    majorTag: {
        alignSelf: 'flex-start',
        backgroundColor: '#F0F9FF',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        marginTop: 6,
    },
    majorTagText: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#0369A1',
        textTransform: 'uppercase',
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        backgroundColor: '#F8FAFC',
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
    },
    footerInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    footerInfoText: {
        fontSize: 11,
        color: '#64748B',
    },
    viewDetailText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#0F172A',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContainer: {
        backgroundColor: '#FFFFFF',
        borderTopLeftRadius: 32,
        borderTopRightRadius: 32,
        height: '92%',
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
        backgroundColor: '#F1F5F9',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    avatarLargeText: {
        fontSize: 32,
        fontWeight: '900',
        color: '#1E293B',
    },
    modalName: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#1E293B',
    },
    modalEmail: {
        fontSize: 14,
        color: '#64748B',
        marginTop: 4,
    },
    statusBadgeModal: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        marginTop: 12,
    },
    statusBadgeText: {
        fontSize: 11,
        fontWeight: 'bold',
        textTransform: 'uppercase',
    },
    detailSection: {
        marginBottom: 24,
    },
    sectionSubTitle: {
        fontSize: 14,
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
    docGrid: {
        flexDirection: 'row',
        gap: 16,
    },
    docItem: {
        flex: 1,
    },
    docLabel: {
        fontSize: 12,
        fontWeight: '700',
        color: '#475569',
        marginBottom: 8,
    },
    docImage: {
        width: '100%',
        height: 180,
        borderRadius: 16,
        backgroundColor: '#F1F5F9',
    },
    docEmpty: {
        width: '100%',
        height: 150,
        backgroundColor: '#F1F5F9',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalButtons: {
        flexDirection: 'row',
        gap: 12,
    },
    modalButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        borderRadius: 16,
        gap: 8,
    },
    approveBtn: {
        backgroundColor: '#0F172A',
        flex: 2,
    },
    approveBtnText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 15,
    },
    rejectBtn: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1.5,
        borderColor: '#EF4444',
    },
    rejectBtnText: {
        color: '#EF4444',
        fontWeight: 'bold',
        fontSize: 15,
    },
    acceptedBanner: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#DCFCE7',
        padding: 16,
        borderRadius: 16,
        gap: 12,
    },
    acceptedBannerText: {
        fontSize: 14,
        color: '#16A34A',
        fontWeight: 'bold',
    }
});
