import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

interface RolePickerProps {
    role: string;
    onRoleChange: (role: string) => void;
    label?: string;
    disabled?: boolean;
}

export const RolePicker = ({
    role,   
    onRoleChange,
    label = "Pilih Peran",
    disabled = false
}: RolePickerProps) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleSelect = (selectedRole: string) => {
        onRoleChange(selectedRole);
        setIsOpen(false);
    };

    return (
        <View style={styles.container}>
            {label ? <Text style={styles.label}>{label}</Text> : null}
            <TouchableOpacity
                style={[styles.pickerButton, disabled && styles.disabled]}
                onPress={() => !disabled && setIsOpen(!isOpen)}
                activeOpacity={0.7}
            >
                <Text style={styles.pickerButtonText}>
                    {role === 'Student' ? 'Mahasiswa' : 'Admin'}
                </Text>
                <Ionicons name={isOpen ? "chevron-up" : "chevron-down"} size={20} color="#64748B" />
            </TouchableOpacity>

            {isOpen && (
                <View style={styles.pickerDropdown}>
                    <TouchableOpacity
                        style={[styles.pickerOption, role === 'Student' && styles.pickerOptionActive]}
                        onPress={() => handleSelect('Student')}
                    >
                        <Text style={[styles.pickerOptionText, role === 'Student' && styles.pickerOptionTextActive]}>Mahasiswa</Text>
                        {role === 'Student' && <Ionicons name="checkmark" size={18} color="#4F46E5" />}
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.pickerOption, role === 'Admin' && styles.pickerOptionActive]}
                        onPress={() => handleSelect('Admin')}
                    >
                        <Text style={[styles.pickerOptionText, role === 'Admin' && styles.pickerOptionTextActive]}>Admin</Text>
                        {role === 'Admin' && <Ionicons name="checkmark" size={18} color="#4F46E5" />}
                    </TouchableOpacity>
                </View>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: 16,
        width: '100%',
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 8,
    },
    pickerButton: {
        backgroundColor: '#F9FAFB',
        borderWidth: 1,
        borderColor: '#D1D5DB',
        borderRadius: 10,
        paddingHorizontal: 16,
        paddingVertical: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    disabled: {
        opacity: 0.6,
    },
    pickerButtonText: {
        fontSize: 15,
        color: '#1F2937',
        fontWeight: '500',
    },
    pickerDropdown: {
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
        overflow: 'hidden',
    },
    pickerOption: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 14,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    pickerOptionActive: {
        backgroundColor: '#EEF2FF',
    },
    pickerOptionText: {
        fontSize: 14,
        color: '#4B5563',
        fontWeight: '500',
    },
    pickerOptionTextActive: {
        color: '#4F46E5',
        fontWeight: 'bold',
    },
});
