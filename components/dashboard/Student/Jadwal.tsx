import React from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';

interface Course {
    id: string;
    code: string;
    name: string;
    credits: number;
    schedule: string;
    room: string;
    lecturer: string;
}

interface StudentJadwalProps {
    admissionData: any;
}

export default function StudentJadwal({ admissionData }: StudentJadwalProps) {
    if (!admissionData) {
        return (
            <View style={[styles.container, { padding: 40, alignItems: 'center' }]}>
                <ActivityIndicator size="large" color="#1E3A8A" />
                <Text style={{ marginTop: 12, color: '#64748B' }}>Memuat data pendaftaran...</Text>
            </View>
        );
    }

    const faculty = admissionData?.faculty || '';
    const major = admissionData?.study_program || '';

    // Mock schedules for different majors
    const scheduleData: Record<string, Course[]> = {
        'Informatika': [
            { id: 'if1', code: 'IF111', name: 'Algoritma & Pemrograman', credits: 4, schedule: 'Senin | 08:00 - 10:30', room: 'Lab Komp 1', lecturer: 'Ir. Budi Santoso' },
            { id: 'if2', code: 'IF112', name: 'Logika Matematika', credits: 3, schedule: 'Selasa | 10:00 - 12:30', room: 'GK1 - 202', lecturer: 'Dr. Maria Ulfa' },
            { id: 'if3', code: 'IF113', name: 'Struktur Data', credits: 4, schedule: 'Rabu | 13:00 - 15:30', room: 'Lab Komp 2', lecturer: 'Hendra Wijaya, M.T.' },
            { id: 'if4', code: 'MKU01', name: 'Pendidikan Agama', credits: 2, schedule: 'Kamis | 08:00 - 10:00', room: 'Auditorium', lecturer: 'Pdt. Johanes' },
            { id: 'if5', code: 'IF114', name: 'Bahasa Inggris Teknik', credits: 2, schedule: 'Jumat | 10:00 - 12:00', room: 'GK2 - 105', lecturer: 'Sarah Wilson, M.Pd.' }
        ],
        'Sistem Informasi': [
            { id: 'si1', code: 'IS112', name: 'Manajemen Proses Bisnis', credits: 3, schedule: 'Senin | 14:40 - 16:00', room: 'GK3 - 305', lecturer: 'Sahulata, Reynoldus' },
            { id: 'si2', code: 'IS113', name: 'Pemrograman Komputer Dasar', credits: 4, schedule: 'Selasa | 07:10 - 09:50', room: 'Software Lab', lecturer: 'Tangka, George' },
            { id: 'si3', code: 'IS111', name: 'Dasar Infrastruktur IT', credits: 3, schedule: 'Kamis | 14:40 - 16:00', room: 'GK1 - 303', lecturer: 'Edson Yahuda Putra' },
            { id: 'si4', code: 'FILG1', name: 'Teladan Kehidupan I', credits: 2, schedule: 'Jumat | 10:10 - 12:00', room: 'GK1 - 401', lecturer: 'Gosal, Felix' },
            { id: 'si5', code: 'COPS1', name: 'Keterampilan Komputer Dasar', credits: 3, schedule: 'Selasa | 13:10 - 14:30', room: 'Keyboarding Lab', lecturer: 'Rolos, Oklin' }
        ],
        'Akuntansi': [
            { id: 'ak1', code: 'AK101', name: 'Pengantar Akuntansi I', credits: 3, schedule: 'Senin | 08:00 - 10:30', room: 'GK2 - 401', lecturer: 'Dra. Siti Aminah' },
            { id: 'ak2', code: 'AK102', name: 'Matematika Ekonomi', credits: 3, schedule: 'Selasa | 13:00 - 15:30', room: 'GK2 - 402', lecturer: 'Dr. Robertus' },
            { id: 'ak3', code: 'AK103', name: 'Pengantar Bisnis', credits: 3, schedule: 'Rabu | 10:00 - 12:30', room: 'GK2 - 403', lecturer: 'Lindawati, S.E.' },
            { id: 'ak4', code: 'MKU02', name: 'Pancasila', credits: 2, schedule: 'Kamis | 14:00 - 16:00', room: 'GK2 - B1', lecturer: 'Abdurrahman, M.H.' },
            { id: 'ak5', code: 'AK104', name: 'Ekonomi Mikro', credits: 3, schedule: 'Jumat | 08:00 - 10:30', room: 'GK2 - 401', lecturer: 'Taufik Hidayat, M.E.' }
        ],
        'Ilmu Keperawatan': [
            { id: 'kp1', code: 'NS101', name: 'Anatomi & Fisiologi I', credits: 4, schedule: 'Senin | 07:30 - 10:00', room: 'Lab Anatomi', lecturer: 'dr. Hendry Sparis' },
            { id: 'kp2', code: 'NS102', name: 'Konsep Dasar Keperawatan', credits: 3, schedule: 'Selasa | 10:30 - 13:00', room: 'Nursing Hall', lecturer: 'Ns. Ratna, M.Kep.' },
            { id: 'kp3', code: 'NS103', name: 'Biokimia Keperawatan', credits: 3, schedule: 'Rabu | 08:00 - 10:30', room: 'GK3 - 101', lecturer: 'Dr. Ahmad Fauzi' },
            { id: 'kp4', code: 'NS104', name: 'Komunikasi Terapeutik', credits: 2, schedule: 'Kamis | 13:00 - 15:00', room: 'Nursing Hall', lecturer: 'Ns. Indah, S.Kep.' },
            { id: 'kp5', code: 'NS105', name: 'Praktikum Dasar Kependudukan', credits: 2, schedule: 'Jumat | 14:00 - 16:00', room: 'Lab Nursing', lecturer: 'Tim Dosen Keperawatan' }
        ],
        'Manajemen': [
            { id: 'mn1', code: 'MN101', name: 'Pengantar Manajemen', credits: 3, schedule: 'Senin | 10:00 - 12:30', room: 'GK2 - 302', lecturer: 'Dr. Antonius' },
            { id: 'mn2', code: 'MN102', name: 'Pemasaran Dasar', credits: 3, schedule: 'Selasa | 08:00 - 10:30', room: 'GK2 - 303', lecturer: 'Anita Sari, M.M.' },
            { id: 'mn3', code: 'MN103', name: 'Statistika Bisnis', credits: 3, schedule: 'Rabu | 13:00 - 15:30', room: 'GK2 - 304', lecturer: 'Dr. Bambang' },
            { id: 'mn4', code: 'MN104', name: 'Perilaku Organisasi', credits: 3, schedule: 'Kamis | 10:00 - 12:30', room: 'GK2 - 305', lecturer: 'Siska Putri, M.Si.' },
            { id: 'mn5', code: 'MN105', name: 'Etika Bisnis', credits: 2, schedule: 'Jumat | 09:00 - 11:00', room: 'GK2 - 302', lecturer: 'Pdt. Markus' }
        ]
    };

    // Generic subjects for any other major
    const genericCourses: Course[] = [
        { id: 'g1', code: 'MKU001', name: 'Bahasa Indonesia', credits: 2, schedule: 'Senin | 10:00 - 12:00', room: 'GK1 - 101', lecturer: 'Drs. Supriatna' },
        { id: 'g2', code: 'MKU002', name: 'Pendidikan Kewarganegaraan', credits: 2, schedule: 'Selasa | 08:00 - 10:00', room: 'GK1 - 102', lecturer: 'Mulyadi, S.H.' },
        { id: 'g3', code: 'MKU003', name: 'Bahasa Inggris Umum', credits: 2, schedule: 'Rabu | 13:00 - 15:00', room: 'GK1 - 201', lecturer: 'Lia Smith, M.A.' },
        { id: 'g4', code: 'MKU004', name: 'Filsafat Ilmu', credits: 2, schedule: 'Kamis | 10:00 - 12:00', room: 'GK1 - 202', lecturer: 'Dr. Yusuf' },
        { id: 'g5', code: 'MKU005', name: 'Etika Kristen', credits: 2, schedule: 'Jumat | 10:00 - 12:00', room: 'Auditorium', lecturer: 'Pdt. Samuel' }
    ];

    const courses = scheduleData[major] || genericCourses;
    const totalSKS = courses.reduce((sum, item) => sum + item.credits, 0);

    return (
        <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
            <View style={styles.container}>
                {/* Academic Info Header */}
                <View style={[styles.academicHeader, { backgroundColor: faculty === 'Ekonomi' ? '#059669' : '#1E3A8A' }]}>
                    <Text style={styles.academicTitle}>Jadwal Kuliah Semester 1</Text>
                    <Text style={styles.academicSubtitle}>
                        {faculty || 'Fakultas'} - {major || 'Program Studi'}
                    </Text>
                    <View style={styles.badgeContainer}>
                        <View style={styles.activeBadge}>
                            <Text style={styles.badgeText}>TA 2026/2027</Text>
                        </View>
                    </View>
                </View>

                {/* Table Header */}
                <View style={styles.tableHeader}>
                    <Text style={[styles.headerText, { flex: 0.5 }]}>No.</Text>
                    <Text style={[styles.headerText, { flex: 2.5 }]}>Mata Kuliah & Dosen</Text>
                    <Text style={[styles.headerText, { flex: 2 }]}>Waktu & Ruangan</Text>
                </View>

                {/* Table Body */}
                <View style={styles.tableBody}>
                    {courses.map((course, index) => (
                        <View key={course.id} style={[styles.row, index % 2 === 1 && styles.rowAlternate]}>
                            <View style={[styles.cell, { flex: 0.5, borderRightWidth: 1, borderColor: '#E2E8F0' }]}>
                                <Text style={styles.noText}>{index + 1}</Text>
                            </View>

                            <View style={[styles.cell, { flex: 2.5, alignItems: 'flex-start', paddingHorizontal: 10 }]}>
                                <Text style={styles.subjectCode}>[{course.code}]</Text>
                                <Text style={styles.subjectName}>{course.name}</Text>
                                <Text style={styles.lecturerInfo}>{course.lecturer} ({course.credits} SKS)</Text>
                            </View>

                            <View style={[styles.cell, { flex: 2, alignItems: 'flex-start', paddingHorizontal: 10 }]}>
                                <Text style={styles.dayText}>{course.schedule.split('|')[0].trim()}</Text>
                                <Text style={styles.timeRoomText}>{course.schedule.split('|')[1].trim()}</Text>
                                <Text style={styles.roomText}>{course.room}</Text>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Footer Summary */}
                <View style={styles.footerContainer}>
                    <View style={styles.sksSummary}>
                        <Text style={styles.sksSummaryText}>Total Kredit Terdaftar: <Text style={styles.sksSummaryValue}>{totalSKS} SKS</Text></Text>
                    </View>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    scrollContainer: {
        flex: 1,
    },
    container: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        marginBottom: 20,
    },
    academicHeader: {
        backgroundColor: '#1E3A8A',
        paddingVertical: 12,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
        borderBottomColor: '#1E3A8A',
    },
    academicTitle: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    academicSubtitle: {
        color: '#DBEAFE',
        fontSize: 12,
        marginTop: 2,
    },
    badgeContainer: {
        flexDirection: 'row',
        marginTop: 10,
    },
    activeBadge: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 20,
    },
    badgeText: {
        color: '#FFFFFF',
        fontSize: 10,
        fontWeight: 'bold',
    },
    tableHeader: {
        flexDirection: 'row',
        backgroundColor: '#F8FAFC',
        borderBottomWidth: 1,
        borderBottomColor: '#CBD5E1',
        paddingVertical: 10,
    },
    headerText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#475569',
        textAlign: 'center',
    },
    tableBody: {
        width: '100%',
    },
    row: {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
        minHeight: 80,
    },
    rowAlternate: {
        backgroundColor: '#F8FAFC',
    },
    cell: {
        justifyContent: 'center',
        paddingVertical: 8,
    },
    noText: {
        fontSize: 12,
        color: '#64748B',
        textAlign: 'center',
    },
    subjectCode: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#1E40AF',
        marginBottom: 2,
    },
    subjectName: {
        fontSize: 12,
        color: '#1E293B',
        fontWeight: '500',
        lineHeight: 16,
    },
    lecturerInfo: {
        fontSize: 10,
        color: '#64748B',
        marginTop: 4,
        fontStyle: 'italic',
    },
    dayText: {
        fontSize: 11,
        fontWeight: 'bold',
        color: '#1E293B',
    },
    timeRoomText: {
        fontSize: 10,
        color: '#64748B',
        marginTop: 4,
    },
    roomText: {
        fontSize: 10,
        color: '#1E40AF',
        fontWeight: 'bold',
        marginTop: 2,
    },
    footerContainer: {
        padding: 16,
        backgroundColor: '#F8FAFC',
        borderBottomWidth: 1,
        borderBottomColor: '#E2E8F0',
    },
    sksSummary: {
        backgroundColor: '#EFF6FF',
        padding: 10,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: '#BFDBFE',
    },
    sksSummaryText: {
        fontSize: 13,
        color: '#1E40AF',
        textAlign: 'center',
    },
    sksSummaryValue: {
        fontWeight: 'bold',
    },
    disclaimerText: {
        fontSize: 11,
        color: '#94A3B8',
        fontStyle: 'italic',
        textAlign: 'center',
    },
});
