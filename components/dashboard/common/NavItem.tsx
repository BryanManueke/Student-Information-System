import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

interface NavItemProps {
    id: string;
    icon: any;
    text: string;
    activeTab: string;
    onSelect: (id: string) => void;
}

export default function NavItem({ id, icon, text, activeTab, onSelect }: NavItemProps) {
    const isActive = activeTab === id;
    return (
        <TouchableOpacity
            style={[styles.navItem, isActive && styles.navItemActive]}
            onPress={() => onSelect(id)}
        >
            <Ionicons
                name={isActive ? icon : `${icon}-outline`}
                size={20}
                color={isActive ? '#2563EB' : '#64748B'}
                style={{ marginRight: 8 }}
            />
            <Text style={[styles.navText, isActive && styles.navTextActive]}>{text}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    navItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        paddingHorizontal: 16,
        borderRadius: 8,
        backgroundColor: '#F8FAFC',
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    navItemActive: {
        backgroundColor: '#EFF6FF',
        borderColor: '#BFDBFE',
    },
    navText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#64748B',
    },
    navTextActive: {
        color: '#2563EB',
    },
});
