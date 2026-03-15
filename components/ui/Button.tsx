import React from 'react';
import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TouchableOpacity,
    TouchableOpacityProps
} from 'react-native';

interface ButtonProps extends TouchableOpacityProps {
    title: string;
    loading?: boolean;
    variant?: 'primary' | 'secondary' | 'outline' | 'danger';
}

export const Button = ({
    title,
    loading,
    variant = 'primary',
    style,
    disabled,
    ...props
}: ButtonProps) => {
    const isSecondary = variant === 'secondary';
    const isOutline = variant === 'outline';
    const isDanger = variant === 'danger';

    return (
        <TouchableOpacity
            style={[
                styles.button,
                isSecondary && styles.buttonSecondary,
                isOutline && styles.buttonOutline,
                isDanger && styles.buttonDanger,
                (disabled || loading) && styles.buttonDisabled,
                style,
            ]}
            disabled={disabled || loading}
            activeOpacity={0.8}
            {...props}
        >
            {loading ? (
                <ActivityIndicator color={isOutline ? '#4F46E5' : '#FFFFFF'} />
            ) : (
                <Text style={[
                    styles.buttonText,
                    isOutline && styles.buttonTextOutline,
                ]}>
                    {title}
                </Text>
            )}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    button: {
        backgroundColor: '#4F46E5',
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#4F46E5',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    buttonSecondary: {
        backgroundColor: '#6B7280',
        shadowColor: '#6B7280',
    },
    buttonOutline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: '#4F46E5',
        shadowOpacity: 0,
        elevation: 0,
    },
    buttonDanger: {
        backgroundColor: '#EF4444',
        shadowColor: '#EF4444',
    },
    buttonDisabled: {
        backgroundColor: '#9CA3AF',
        shadowOpacity: 0,
        elevation: 0,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },
    buttonTextOutline: {
        color: '#4F46E5',
    },
});
