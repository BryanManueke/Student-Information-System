import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

interface ProfilBiodataProps {
    admissionData: any;
    formData: any;
    setFormData: (data: any) => void;
    faculties: string[];
    studyProgramsByFaculty: Record<string, string[]>;
    handleUpload: (field: any) => void;
    uploadingField: string | null;
    handleSubmitBiodata: () => void;
    isSubmitting: boolean;
    isFinalizing: boolean;
    handleFinalize: () => void;
    handleReset: () => void;
    setActiveTab: (tab: string) => void;
}

const DataRow = ({ label, value }: { label: string, value: string | number }) => (
    <View style={styles.dataRow}>
        <Text style={styles.dataLabel}>{label}</Text>
        <Text style={styles.dataValue}>{value}</Text>
    </View>
);

const InputGroup = ({ label, value, onChange, placeholder, keyboardType = 'default' }: any) => (
    <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>{label}</Text>
        <TextInput
            style={styles.textInput}
            value={value}
            onChangeText={onChange}
            placeholder={placeholder}
            keyboardType={keyboardType}
        />
    </View>
);

const DocumentRow = ({ title, status, onUpload, isUploading }: any) => (
    <View style={styles.documentRow}>
        <View style={styles.documentInfo}>
            <Text style={styles.documentTitle}>{title}</Text>
            <View style={[styles.statusBadge, status === 'Uploaded' ? styles.statusUploaded : styles.statusMissing]}>
                <Text style={[styles.statusText, status === 'Uploaded' ? styles.statusTextUploaded : styles.statusTextMissing]}>
                    {status === 'Uploaded' ? 'Tersimpan' : 'Belum Ada'}
                </Text>
            </View>
        </View>
        <TouchableOpacity
            style={[styles.uploadButton, isUploading && styles.uploadButtonDisabled]}
            onPress={onUpload}
            disabled={isUploading}
        >
            {isUploading ? (
                <ActivityIndicator size="small" color="#6366F1" />
            ) : (
                <Ionicons name="cloud-upload-outline" size={20} color="#6366F1" />
            )}
            <Text style={styles.uploadButtonText}>{status === 'Uploaded' ? 'Ganti' : 'Unggah'}</Text>
        </TouchableOpacity>
    </View>
);

export default function ProfilBiodata({
    admissionData,
    formData,
    setFormData,
    faculties,
    studyProgramsByFaculty,
    handleUpload,
    uploadingField,
    handleSubmitBiodata,
    isSubmitting,
    isFinalizing,
    handleFinalize,
    handleReset,
    setActiveTab
}: ProfilBiodataProps) {
    const isProfileComplete = admissionData?.full_name ? true : false;
    const [facultyDropdownOpen, setFacultyDropdownOpen] = useState(false);
    const [studyProgramDropdownOpen, setStudyProgramDropdownOpen] = useState(false);
    const [genderDropdownOpen, setGenderDropdownOpen] = useState(false);
    const [residencyDropdownOpen, setResidencyDropdownOpen] = useState(false);
    const [dormDropdownOpen, setDormDropdownOpen] = useState(false);

    return (
        <View style={styles.profileSection}>
            <View style={styles.card}>
                <View style={styles.cardHeaderFlex}>
                    <Ionicons name="document-text" size={24} color="#6366F1" />
                    <Text style={styles.cardTitle}>Pendaftaran Mahasiswa Baru</Text>
                </View>

                {!isProfileComplete && admissionData?.registration_status === 'Draft' && (
                    <View style={styles.flowTracker}>
                        <View style={styles.flowTrack}>
                            <View style={[styles.flowActive, {
                                width:
                                    admissionData?.full_name && admissionData?.phone_number && admissionData?.faculty && admissionData?.study_program
                                        ? admissionData?.passport_photo && admissionData?.id_card && admissionData?.diploma ? '100%' : '75%'
                                        : '30%'
                            } as any]} />
                        </View>
                        <Text style={styles.flowLabel}>Lengkapi biodata & dokumen untuk mengirim pendaftaran</Text>
                    </View>
                )}

                {isProfileComplete ? (
                    <View style={styles.dataGrid}>
                        <DataRow label="Nama Lengkap" value={admissionData?.full_name || '-'} />
                        <DataRow label="Email" value={admissionData?.email || '-'} />
                        <DataRow label="Nomor Telepon" value={admissionData?.phone_number || '-'} />
                        <DataRow label="Alamat" value={admissionData?.address || '-'} />
                        <DataRow label="Kelamin" value={admissionData?.gender || '-'} />
                        <DataRow label="Tempat Lahir" value={admissionData?.place_of_birth || '-'} />
                        <View style={styles.divider} />
                        <Text style={styles.subsectionTitle}>Pilihan Program Studi</Text>
                        <DataRow label="Asal Sekolah" value={admissionData?.high_school || '-'} />
                        <DataRow label="Nilai Rata-rata Ujian" value={admissionData?.gpa || '-'} />
                        <DataRow label="Fakultas" value={admissionData?.faculty || '-'} />
                        <DataRow label="Program Studi" value={admissionData?.study_program || '-'} />
                        <DataRow label="Tempat Tinggal" value={admissionData?.residency_type || '-'} />
                        {admissionData?.residency_type === 'Asrama' && (
                            <DataRow label="Nama Asrama" value={admissionData?.dorm_name || '-'} />
                        )}

                        <View style={styles.statusBox}>
                            <Text style={styles.statusBoxLabel}>Status Verifikasi:</Text>
                            <Text style={styles.statusBoxValue}>{admissionData?.registration_status}</Text>
                        </View>
                    </View>
                ) : (
                    <View style={styles.formContainer}>
                        <Text style={styles.formDesc}>Lengkapi form berikut untuk memulai pendaftaran resmi Anda.</Text>

                        {/* Gender Dropdown */}
                        <View style={[styles.inputGroup, { zIndex: 100 }]}>
                            <Text style={styles.inputLabel}>Jenis Kelamin *</Text>
                            <View style={styles.dropdownWrapper}>
                                <TouchableOpacity
                                    style={styles.dropdownHeader}
                                    activeOpacity={0.7}
                                    onPress={() => {
                                        setGenderDropdownOpen(!genderDropdownOpen);
                                        setFacultyDropdownOpen(false);
                                        setStudyProgramDropdownOpen(false);
                                        setResidencyDropdownOpen(false);
                                        setDormDropdownOpen(false);
                                    }}
                                >
                                    <Text style={formData.gender ? styles.dropdownHeaderText : styles.dropdownHeaderPlaceholder}>
                                        {formData.gender || "Pilih Jenis Kelamin"}
                                    </Text>
                                    <Ionicons name={genderDropdownOpen ? "chevron-up" : "chevron-down"} size={20} color="#64748B" />
                                </TouchableOpacity>

                                {genderDropdownOpen && (
                                    <View style={styles.dropdownList}>
                                        {['Laki-laki', 'Perempuan'].map((g) => (
                                            <TouchableOpacity
                                                key={g}
                                                style={styles.dropdownItem}
                                                onPress={() => {
                                                    setFormData({ ...formData, gender: g, dorm_name: '' });
                                                    setGenderDropdownOpen(false);
                                                }}
                                            >
                                                <Text style={[styles.dropdownItemText, formData.gender === g && styles.dropdownItemTextActive]}>
                                                    {g}
                                                </Text>
                                                {formData.gender === g && <Ionicons name="checkmark" size={18} color="#6366F1" />}
                                            </TouchableOpacity>
                                        ))}
                                    </View>
                                )}
                            </View>
                        </View>

                        <InputGroup
                            label="Nama Lengkap *"
                            value={formData.full_name}
                            onChange={(text: string) => setFormData({ ...formData, full_name: text })}
                            placeholder="Masukkan nama sesuai Ijazah"
                        />
                        <InputGroup
                            label="Alamat Lengkap *"
                            value={formData.address}
                            onChange={(text: string) => setFormData({ ...formData, address: text })}
                            placeholder="Contoh: Jl. Merdeka No. 12"
                        />
                        <InputGroup
                            label="Nomor Telepon / WhatsApp *"
                            value={formData.phone_number}
                            onChange={(text: string) => setFormData({ ...formData, phone_number: text })}
                            placeholder="Contoh: 081234567890"
                            keyboardType="phone-pad"
                        />

                        <View style={styles.divider} />
                        <Text style={styles.subsectionTitle}>Pendidikan & Peminatan</Text>

                        <InputGroup
                            label="Asal Sekolah *"
                            value={formData.high_school}
                            onChange={(text: string) => setFormData({ ...formData, high_school: text })}
                            placeholder="Nama SMA / SMK / MA"
                        />

                        {/* Faculty Dropdown */}
                        <View style={[styles.inputGroup, { zIndex: 90 }]}>
                            <Text style={styles.inputLabel}>Fakultas *</Text>
                            <View style={styles.dropdownWrapper}>
                                <TouchableOpacity
                                    style={styles.dropdownHeader}
                                    onPress={() => {
                                        setFacultyDropdownOpen(!facultyDropdownOpen);
                                        setStudyProgramDropdownOpen(false);
                                        setGenderDropdownOpen(false);
                                        setResidencyDropdownOpen(false);
                                        setDormDropdownOpen(false);
                                    }}
                                >
                                    <Text style={formData.faculty ? styles.dropdownHeaderText : styles.dropdownHeaderPlaceholder}>
                                        {formData.faculty || "Pilih Fakultas"}
                                    </Text>
                                    <Ionicons name={facultyDropdownOpen ? "chevron-up" : "chevron-down"} size={20} color="#64748B" />
                                </TouchableOpacity>

                                {facultyDropdownOpen && (
                                    <View style={styles.dropdownList}>
                                        {faculties.map((f) => (
                                            <TouchableOpacity
                                                key={f}
                                                style={styles.dropdownItem}
                                                onPress={() => {
                                                    setFormData({ ...formData, faculty: f, study_program: '' });
                                                    setFacultyDropdownOpen(false);
                                                }}
                                            >
                                                <Text style={[styles.dropdownItemText, formData.faculty === f && styles.dropdownItemTextActive]}>{f}</Text>
                                            </TouchableOpacity>
                                        ))}
                                    </View>
                                )}
                            </View>
                        </View>

                        {/* Study Program Dropdown */}
                        {formData.faculty && (
                            <View style={[styles.inputGroup, { zIndex: 80 }]}>
                                <Text style={styles.inputLabel}>Program Studi *</Text>
                                <View style={styles.dropdownWrapper}>
                                    <TouchableOpacity
                                        style={styles.dropdownHeader}
                                        onPress={() => {
                                            setStudyProgramDropdownOpen(!studyProgramDropdownOpen);
                                            setFacultyDropdownOpen(false);
                                            setGenderDropdownOpen(false);
                                            setResidencyDropdownOpen(false);
                                            setDormDropdownOpen(false);
                                        }}
                                    >
                                        <Text style={formData.study_program ? styles.dropdownHeaderText : styles.dropdownHeaderPlaceholder}>
                                            {formData.study_program || "Pilih Program Studi"}
                                        </Text>
                                        <Ionicons name={studyProgramDropdownOpen ? "chevron-up" : "chevron-down"} size={20} color="#64748B" />
                                    </TouchableOpacity>

                                    {studyProgramDropdownOpen && (
                                        <View style={styles.dropdownList}>
                                            {(studyProgramsByFaculty[formData.faculty] || []).map((p) => (
                                                <TouchableOpacity
                                                    key={p}
                                                    style={styles.dropdownItem}
                                                    onPress={() => {
                                                        setFormData({ ...formData, study_program: p });
                                                        setStudyProgramDropdownOpen(false);
                                                    }}
                                                >
                                                    <Text style={[styles.dropdownItemText, formData.study_program === p && styles.dropdownItemTextActive]}>{p}</Text>
                                                </TouchableOpacity>
                                            ))}
                                        </View>
                                    )}
                                </View>
                            </View>
                        )}

                        <View style={styles.divider} />
                        <Text style={styles.subsectionTitle}>Pilihan Tempat Tinggal</Text>

                        {/* Residency Dropdown */}
                        <View style={[styles.inputGroup, { zIndex: 70 }]}>
                            <Text style={styles.inputLabel}>Jenis Tempat Tinggal *</Text>
                            <View style={styles.dropdownWrapper}>
                                <TouchableOpacity
                                    style={styles.dropdownHeader}
                                    onPress={() => {
                                        setResidencyDropdownOpen(!residencyDropdownOpen);
                                        setDormDropdownOpen(false);
                                        setFacultyDropdownOpen(false);
                                        setStudyProgramDropdownOpen(false);
                                        setGenderDropdownOpen(false);
                                    }}
                                >
                                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                                        {formData.residency_type && (
                                            <Ionicons
                                                name={formData.residency_type === 'Asrama' ? "business" : "home"}
                                                size={18}
                                                color="#6366F1"
                                            />
                                        )}
                                        <Text style={formData.residency_type ? styles.dropdownHeaderText : styles.dropdownHeaderPlaceholder}>
                                            {formData.residency_type || "Pilih Tempat Tinggal"}
                                        </Text>
                                    </View>
                                    <Ionicons name={residencyDropdownOpen ? "chevron-up" : "chevron-down"} size={20} color="#64748B" />
                                </TouchableOpacity>

                                {residencyDropdownOpen && (
                                    <View style={styles.dropdownList}>
                                        {['Asrama', 'Outsider Dekat', 'Outsider Jauh'].map((r) => (
                                            <TouchableOpacity
                                                key={r}
                                                style={styles.dropdownItem}
                                                onPress={() => {
                                                    setFormData({ ...formData, residency_type: r, dorm_name: '' });
                                                    setResidencyDropdownOpen(false);
                                                }}
                                            >
                                                <Text style={[styles.dropdownItemText, formData.residency_type === r && styles.dropdownItemTextActive]}>{r}</Text>
                                            </TouchableOpacity>
                                        ))}
                                    </View>
                                )}
                            </View>
                        </View>

                        {formData.residency_type === 'Asrama' && formData.gender && (
                            <>
                                <View style={[styles.inputGroup, { zIndex: 60 }]}>
                                    <Text style={styles.inputLabel}>Gedung Asrama *</Text>
                                    <View style={styles.dropdownWrapper}>
                                        <TouchableOpacity
                                            style={styles.dropdownHeader}
                                            onPress={() => {
                                                setDormDropdownOpen(!dormDropdownOpen);
                                                setResidencyDropdownOpen(false);
                                                setFacultyDropdownOpen(false);
                                                setStudyProgramDropdownOpen(false);
                                                setGenderDropdownOpen(false);
                                            }}
                                        >
                                            <Text style={formData.dorm_name ? styles.dropdownHeaderText : styles.dropdownHeaderPlaceholder}>
                                                {formData.dorm_name || "Pilih Gedung Asrama"}
                                            </Text>
                                            <Ionicons name={dormDropdownOpen ? "chevron-up" : "chevron-down"} size={20} color="#64748B" />
                                        </TouchableOpacity>

                                        {dormDropdownOpen && (
                                            <View style={styles.dropdownList}>
                                                {(formData.gender === 'Laki-laki'
                                                    ? ['Crystal', 'Guesthouse', 'Genset']
                                                    : ['Edelwys', 'Jasmine', 'Anex', 'Bougenfil']
                                                ).map((d) => (
                                                    <TouchableOpacity
                                                        key={d}
                                                        style={styles.dropdownItem}
                                                        onPress={() => {
                                                            setFormData({ ...formData, dorm_name: d });
                                                            setDormDropdownOpen(false);
                                                        }}
                                                    >
                                                        <Text style={[styles.dropdownItemText, formData.dorm_name === d && styles.dropdownItemTextActive]}>{d}</Text>
                                                    </TouchableOpacity>
                                                ))}
                                            </View>
                                        )}
                                    </View>
                                </View>
                            </>
                        )}

                        <View style={styles.divider} />
                        <Text style={styles.subsectionTitle}>Dokumen Pendukung *</Text>
                        <Text style={styles.formDesc}>Unggah dokumen berikut untuk melengkapi pendaftaran Anda.</Text>

                        <View style={styles.documentsList}>
                            <DocumentRow
                                title="Pas Foto Terbaru (3x4)"
                                status={admissionData?.passport_photo ? 'Uploaded' : 'Missing'}
                                onUpload={() => handleUpload('passport_photo')}
                                isUploading={uploadingField === 'passport_photo'}
                            />
                            <DocumentRow
                                title="Scan KTP / Kartu Keluarga"
                                status={admissionData?.id_card ? 'Uploaded' : 'Missing'}
                                onUpload={() => handleUpload('id_card')}
                                isUploading={uploadingField === 'id_card'}
                            />
                            <DocumentRow
                                title="Scan Ijazah Terakhir / SKL"
                                status={admissionData?.diploma ? 'Uploaded' : 'Missing'}
                                onUpload={() => handleUpload('diploma')}
                                isUploading={uploadingField === 'diploma'}
                            />
                        </View>

                        <TouchableOpacity
                            style={[styles.submitButton, isSubmitting && styles.submitButtonDisabled]}
                            onPress={handleSubmitBiodata}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <ActivityIndicator color="#fff" />
                            ) : (
                                <Text style={styles.submitButtonText}>Simpan Perubahan Biodata</Text>
                            )}
                        </TouchableOpacity>

                        {/* Section Finalisasi */}
                        {admissionData?.registration_status === 'Draft' && (admissionData?.passport_photo || admissionData?.id_card || admissionData?.diploma) && (
                            <View style={styles.finalizeSection}>
                                <View style={styles.divider} />
                                <Text style={styles.finalizeText}>
                                    {admissionData?.passport_photo && admissionData?.id_card && admissionData?.diploma
                                        ? "Dokumen Anda sudah lengkap! Klik tombol di bawah untuk mengirim pendaftaran ke tim verifikasi."
                                        : "Lengkapi semua dokumen di atas agar pendaftaran dapat dikirim untuk diverifikasi."}
                                </Text>

                                <TouchableOpacity
                                    style={[
                                        styles.finalizeButton,
                                        (isFinalizing || !admissionData?.passport_photo || !admissionData?.id_card || !admissionData?.diploma) && styles.finalizeButtonDisabled
                                    ]}
                                    onPress={handleFinalize}
                                    disabled={isFinalizing || !admissionData?.passport_photo || !admissionData?.id_card || !admissionData?.diploma}
                                >
                                    {isFinalizing ? <ActivityIndicator color="#fff" /> : <Text style={styles.finalizeButtonText}>Kirim Seluruh Pendaftaran</Text>}
                                </TouchableOpacity>
                            </View>
                        )}

                        <TouchableOpacity style={styles.resetBtn} onPress={handleReset}>
                            <Text style={styles.resetBtnText}>Hapus Seluruh Data Pendaftaran (Reset)</Text>
                        </TouchableOpacity>

                        {admissionData?.registration_status === 'Pending Verification' && (
                            <TouchableOpacity
                                style={[styles.submitButton, { backgroundColor: '#6366F1', marginTop: 24 }]}
                                onPress={() => setActiveTab('verification')}
                            >
                                <Text style={styles.submitButtonText}>Cek Status Verifikasi</Text>
                                <Ionicons name="arrow-forward" size={18} color="#FFF" style={{ marginLeft: 8 }} />
                            </TouchableOpacity>
                        )}
                    </View>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    profileSection: {
        width: '100%',
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 24,
        padding: 24,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#F1F5F9',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.04,
        shadowRadius: 12,
        elevation: 2,
    },
    cardHeaderFlex: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 20,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: '#1E293B',
        letterSpacing: -0.5,
    },
    flowTracker: {
        marginBottom: 32,
    },
    flowTrack: {
        height: 6,
        backgroundColor: '#F1F5F9',
        borderRadius: 3,
        overflow: 'hidden',
        marginBottom: 8,
    },
    flowActive: {
        height: '100%',
        backgroundColor: '#6366F1',
    },
    flowLabel: {
        fontSize: 12,
        color: '#64748B',
        fontWeight: '500',
    },
    formContainer: {
        width: '100%',
    },
    formDesc: {
        fontSize: 14,
        color: '#64748B',
        marginBottom: 24,
        lineHeight: 20,
    },
    inputGroup: {
        marginBottom: 20,
    },
    inputLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#344155',
        marginBottom: 8,
    },
    textInput: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 12,
        padding: 14,
        fontSize: 15,
        color: '#1E293B',
    },
    divider: {
        height: 1,
        backgroundColor: '#F1F5F9',
        marginVertical: 24,
    },
    subsectionTitle: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#334155',
        marginBottom: 16,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    dropdownWrapper: {
        position: 'relative',
    },
    dropdownHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 12,
        padding: 14,
    },
    dropdownHeaderText: {
        fontSize: 15,
        color: '#1E293B',
    },
    dropdownHeaderPlaceholder: {
        fontSize: 15,
        color: '#94A3B8',
    },
    dropdownList: {
        marginTop: 4,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    dropdownItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    dropdownItemText: {
        fontSize: 14,
        color: '#475569',
    },
    dropdownItemTextActive: {
        color: '#6366F1',
        fontWeight: 'bold',
    },
    documentsList: {
        gap: 12,
        marginBottom: 24,
    },
    documentRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#F8FAFC',
        padding: 12,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    documentInfo: {
        flex: 1,
    },
    documentTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1E293B',
        marginBottom: 4,
    },
    statusBadge: {
        alignSelf: 'flex-start',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 6,
    },
    statusUploaded: {
        backgroundColor: '#DCFCE7',
    },
    statusMissing: {
        backgroundColor: '#FEE2E2',
    },
    statusText: {
        fontSize: 11,
        fontWeight: 'bold',
    },
    statusTextUploaded: {
        color: '#16A34A',
    },
    statusTextMissing: {
        color: '#EF4444',
    },
    uploadButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#6366F1',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 8,
    },
    uploadButtonDisabled: {
        opacity: 0.5,
    },
    uploadButtonText: {
        color: '#6366F1',
        fontSize: 13,
        fontWeight: 'bold',
    },
    submitButton: {
        backgroundColor: '#1E293B',
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10,
    },
    submitButtonDisabled: {
        backgroundColor: '#94A3B8',
    },
    submitButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
    finalizeSection: {
        marginTop: 10,
    },
    finalizeText: {
        fontSize: 13,
        color: '#64748B',
        textAlign: 'center',
        lineHeight: 20,
        marginBottom: 16,
    },
    finalizeButton: {
        backgroundColor: '#16A34A',
        paddingVertical: 16,
        borderRadius: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    finalizeButtonDisabled: {
        backgroundColor: '#F1F5F9',
    },
    finalizeButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
    dataGrid: {
        gap: 16,
    },
    dataRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    dataLabel: {
        fontSize: 14,
        color: '#64748B',
    },
    dataValue: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#1E293B',
        textAlign: 'right',
        flex: 1,
        marginLeft: 20,
    },
    statusBox: {
        backgroundColor: '#EEF2FF',
        padding: 16,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E0E7FF',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
    },
    statusBoxLabel: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#4338CA',
    },
    statusBoxValue: {
        fontSize: 14,
        fontWeight: '900',
        color: '#6366F1',
    },
    resetBtn: {
        marginTop: 40,
        padding: 15,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#EF4444',
        borderRadius: 10,
    },
    resetBtnText: {
        color: '#EF4444',
        fontSize: 13,
        fontWeight: 'bold',
    },
});
