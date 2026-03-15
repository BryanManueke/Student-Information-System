import { Ionicons } from '@expo/vector-icons';
import { useMutation, useQuery } from 'convex/react';
import * as DocumentPicker from 'expo-document-picker';
import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// API & Context
import { api } from '../convex/_generated/api';
import { useAuth } from './context/AuthContext';

// Common Components & Styles
import { dashboardStyles as styles } from '../components/dashboard/common/DashboardStyles';
import NavItem from '../components/dashboard/common/NavItem';

// Admin Components
import AdminView from '../components/dashboard/Admin/AdminView';

// Student Components
import BerandaUtama from '../components/dashboard/Student/BerandaUtama';
import Hasil from '../components/dashboard/Student/Hasil';
import Jadwal from '../components/dashboard/Student/Jadwal';
import Pembayaran from '../components/dashboard/Student/Pembayaran';
import ProfilBiodata from '../components/dashboard/Student/ProfilBiodata';
import Verifikasi from '../components/dashboard/Student/Verifikasi';

export default function DashboardScreen() {
  const { signOut, user } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const insets = useSafeAreaInsets();

  // Identify Role
  const isAdmin = user?.role === 'Admin' || user?.role === 'Teacher';

  // Data Selection Configuration
  const faculties = [
    'Ilmu Komputer',
    'Ekonomi',
    'Perawat',
    'Filsafat',
    'FKIP',
    'Arsitektur'
  ];

  const studyProgramsByFaculty: Record<string, string[]> = {
    'Ilmu Komputer': ['Informatika', 'Sistem Informasi', 'Teknologi Informasi'],
    'Ekonomi': ['Akuntansi', 'Manajemen'],
    'Arsitektur': ['Teknik Arsitektur'],
    'Perawat': ['Profesi Ners', 'Ilmu Keperawatan'],
    'Filsafat': ['Ilmu Filsafat', 'Filsafat Agama'],
    'FKIP': ['Pendidikan Bahasa Inggris', 'Pendidikan Agama'],
  };

  // Convex Operations
  const admissionData = useQuery(api.admissions.getMyAdmission, { email: user?.email || undefined });
  const submitBiodataMutation = useMutation(api.admissions.submitBiodata);
  const generateUploadUrl = useMutation(api.admissions.generateUploadUrl);
  const updateDocuments = useMutation(api.admissions.updateDocuments);
  const finalizeApplication = useMutation(api.admissions.finalizeApplication);
  const deleteAdmissionMutation = useMutation(api.admissions.deleteAdmission);

  // Local State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFinalizing, setIsFinalizing] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    phone_number: '',
    address: '',
    gender: 'Laki-laki',
    place_of_birth: '',
    date_of_birth: '',
    nationality: 'WNI',
    religion: 'Kristen',
    high_school: '',
    graduation_year: '',
    major_in_high_school: '',
    gpa: '',
    faculty: '',
    study_program: '',
    residency_type: 'Asrama',
    dorm_name: ''
  });

  // Sync data from Convex to Form State
  React.useEffect(() => {
    if (admissionData) {
      setFormData({
        phone_number: admissionData.phone_number || '',
        address: admissionData.address || '',
        gender: admissionData.gender || 'Laki-laki',
        place_of_birth: admissionData.place_of_birth || '',
        date_of_birth: admissionData.date_of_birth || '',
        nationality: admissionData.nationality || 'WNI',
        religion: admissionData.religion || 'Kristen',
        high_school: admissionData.high_school || '',
        graduation_year: admissionData.graduation_year?.toString() || '',
        major_in_high_school: admissionData.major_in_high_school || '',
        gpa: admissionData.gpa?.toString() || '',
        faculty: admissionData.faculty || '',
        study_program: admissionData.study_program || '',
        residency_type: admissionData.residency_type || 'Asrama',
        dorm_name: admissionData.dorm_name || ''
      });
    }
  }, [admissionData]);

  const isProfileComplete = admissionData?.full_name ? true : false;
  const displayName = user?.name || admissionData?.full_name || 'Mahasiswa Baru';

  // Action Handlers
  const handleSubmitBiodata = async () => {
    if (!formData.phone_number || !formData.address || !formData.high_school || !formData.faculty) {
      Alert.alert('Perhatian', 'Mohon lengkapi bagian yang penting (Nomor HP, Alamat, Asal Sekolah, Fakultas).');
      return;
    }

    setIsSubmitting(true);
    try {
      await submitBiodataMutation({
        full_name: user?.name,
        email: user?.email,
        phone_number: formData.phone_number,
        gender: formData.gender,
        date_of_birth: formData.date_of_birth,
        place_of_birth: formData.place_of_birth,
        address: formData.address,
        nationality: formData.nationality,
        religion: formData.religion,
        high_school: formData.high_school,
        graduation_year: Number(formData.graduation_year) || 2026,
        major_in_high_school: formData.major_in_high_school,
        gpa: Number(formData.gpa) || 0,
        faculty: formData.faculty,
        study_program: formData.study_program,
        residency_type: formData.residency_type,
        dorm_name: formData.dorm_name,
      });

      if (admissionData?.passport_photo && admissionData?.id_card && admissionData?.diploma) {
        Alert.alert('Biodata Terupdate', 'Biodata Anda telah disimpan. Karena dokumen sudah lengkap, Anda sekarang bisa mengirim pendaftaran.');
      } else {
        Alert.alert('Berhasil', 'Biodata berhasil disimpan. Silakan unggah dokumen.');
      }
    } catch (e: any) {
      Alert.alert('Gagal Menyimpan', e.message || 'Terjadi kesalahan sistem.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUpload = async (field: "passport_photo" | "id_card" | "diploma") => {
    if (!user?.email) {
      Alert.alert("Perhatian", "Data login tidak ditemukan.");
      return;
    }

    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['image/*', 'application/pdf'],
        copyToCacheDirectory: true,
      });

      if (result.canceled) return;

      const file = result.assets[0];
      setUploadingField(field);

      const uploadUrl = await generateUploadUrl();
      if (!uploadUrl) throw new Error("Gagal membuat link pengunggahan.");

      const response = await fetch(file.uri);
      const blob = await response.blob();

      const storageIdResult = await fetch(uploadUrl, {
        method: "POST",
        headers: { "Content-Type": file.mimeType || "application/octet-stream" },
        body: blob,
      });

      if (!storageIdResult.ok) throw new Error("Gagal mengunggah file ke server.");

      const resData = await storageIdResult.json();
      await updateDocuments({ email: user.email, field, storageId: resData.storageId });

      Alert.alert("Berhasil", "Dokumen telah diunggah.");
    } catch (error: any) {
      Alert.alert("Gagal Unggah", error.message || "Terjadi kesalahan.");
    } finally {
      setUploadingField(null);
    }
  };

  const handleFinalize = async () => {
    setIsFinalizing(true);
    try {
      await finalizeApplication({ email: user?.email || "" });
      Alert.alert("Berhasil", "Pendaftaran telah dikirim.");
      setActiveTab('dashboard');
    } catch (err: any) {
      Alert.alert("Perhatian", err.message || "Gagal mengirim.");
    } finally {
      setIsFinalizing(false);
    }
  };

  const handleReset = async () => {
    Alert.alert(
      "Hapus Data",
      "Apakah Anda yakin ingin menghapus data pendaftaran Anda?",
      [
        { text: "Batal", style: "cancel" },
        {
          text: "Ya, Hapus",
          style: "destructive",
          onPress: async () => {
            try {
              await deleteAdmissionMutation({ email: user?.email || "" });
              Alert.alert("Dihapus", "Data pendaftaran telah dibersihkan.");
              setActiveTab('dashboard');
            } catch (e) { Alert.alert("Gagal", "Gagal menghapus."); }
          }
        }
      ]
    );
  };

  // Render Logic
  if (isAdmin) {
    return (
      <View style={[styles.safeArea, { paddingTop: insets.top }]}>
        <View style={styles.container}>
          <View style={styles.header}>
            <View style={styles.headerTitleContainer}>
              <View style={styles.logoPlaceholder}>
                <Ionicons name="school" size={24} color="#FFF" />
              </View>
              <View>
                <Text style={styles.headerTitle}>UNIVERSITAS KLABAT</Text>
                <Text style={styles.headerSubtitle}>Portal Admin</Text>
              </View>
            </View>
            <TouchableOpacity onPress={signOut} style={styles.logoutButton}>
              <Ionicons name="log-out-outline" size={20} color="#EF4444" />
            </TouchableOpacity>
          </View>
          <AdminView />
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.safeArea, { paddingTop: insets.top }]}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.headerTitleContainer}>
            <View style={styles.logoPlaceholder}>
              <Ionicons name="school" size={24} color="#FFF" />
            </View>
            <View>
              <Text style={styles.headerTitle}>UNIVERSITAS KLABAT</Text>
              <Text style={styles.headerSubtitle}>Sistem Informasi Mahasiswa</Text>
            </View>
          </View>
          <TouchableOpacity onPress={signOut} style={styles.logoutButton}>
            <Ionicons name="log-out-outline" size={20} color="#EF4444" />
          </TouchableOpacity>
        </View>

        {/* Tab Navigation */}
        <View style={styles.navBar}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.navItemsContainer}>
            <NavItem id="dashboard" icon="home" text="Beranda Utama" activeTab={activeTab} onSelect={setActiveTab} />
            <NavItem id="profile" icon="person" text="Profil & Biodata" activeTab={activeTab} onSelect={setActiveTab} />
            <NavItem id="verification" icon="shield-checkmark" text="Verifikasi" activeTab={activeTab} onSelect={setActiveTab} />
            <NavItem id="result" icon="trophy" text="Hasil" activeTab={activeTab} onSelect={setActiveTab} />
            {admissionData?.registration_status === 'Accepted' && (
              <>
                <NavItem id="payment" icon="card" text="Pembayaran" activeTab={activeTab} onSelect={setActiveTab} />
                <NavItem id="academic" icon="calendar" text="Perkuliahan" activeTab={activeTab} onSelect={setActiveTab} />
              </>
            )}
          </ScrollView>
        </View>

        {/* Content Area */}
        <ScrollView style={styles.contentArea} contentContainerStyle={styles.contentScroll} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          {activeTab === 'dashboard' && (
            <BerandaUtama
              displayName={displayName}
              isProfileComplete={isProfileComplete}
              admissionData={admissionData}
              setActiveTab={setActiveTab}
            />
          )}
          {activeTab === 'profile' && (
            <ProfilBiodata
              admissionData={admissionData}
              formData={formData}
              setFormData={setFormData}
              faculties={faculties}
              studyProgramsByFaculty={studyProgramsByFaculty}
              handleUpload={handleUpload}
              uploadingField={uploadingField}
              handleSubmitBiodata={handleSubmitBiodata}
              isSubmitting={isSubmitting}
              isFinalizing={isFinalizing}
              handleFinalize={handleFinalize}
              handleReset={handleReset}
              setActiveTab={setActiveTab}
            />
          )}
          {activeTab === 'verification' && (
            <Verifikasi
              admissionData={admissionData}
              setActiveTab={setActiveTab}
            />
          )}
          {activeTab === 'result' && (
            <Hasil
              admissionData={admissionData}
              setActiveTab={setActiveTab}
            />
          )}
          {activeTab === 'payment' && (
            <Pembayaran
              admissionData={admissionData}
              setActiveTab={setActiveTab}
            />
          )}
          {activeTab === 'academic' && <Jadwal admissionData={admissionData} />}
        </ScrollView>
      </View>
    </View>
  );
}
