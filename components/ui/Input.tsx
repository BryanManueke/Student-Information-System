import React from 'react';
import {
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    View
} from 'react-native';

interface InputProps extends TextInputProps {
    label: string;
    error?: string;
    rightElement?: React.ReactNode;
}

import { forwardRef } from 'react';

export const Input = forwardRef<TextInput, InputProps>(({ label, error, style, rightElement, ...props }, ref) => {
    return (
        <View style={styles.container}>
            <Text style={styles.label}>{label}</Text>
            <View style={styles.inputWrapper}>
                <TextInput
                    ref={ref}
                    style={[
                        styles.input,
                        error ? styles.inputError : null,
                        rightElement ? { paddingRight: 45 } : null,
                        style,
                    ]}
                    {...props}
                />
                {rightElement && (
                    <View style={styles.rightElement}>
                        {rightElement}
                    </View>
                )}
            </View>
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
        </View>
    );
});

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
    inputWrapper: {
        position: 'relative',
        justifyContent: 'center',
    },
    input: {
        backgroundColor: '#F9FAFB',
        borderWidth: 1,
        borderColor: '#D1D5DB',
        borderRadius: 10,
        paddingHorizontal: 16,
        paddingVertical: 12,
        fontSize: 15,
        color: '#1F2937',
        width: '100%',
    },
    rightElement: {
        position: 'absolute',
        right: 12,
        height: '100%',
        justifyContent: 'center',
        zIndex: 1,
    },
    inputError: {
        borderColor: '#EF4444',
    },
    errorText: {
        color: '#EF4444',
        fontSize: 12,
        marginTop: 4,
    },
});
