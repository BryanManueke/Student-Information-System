import { router } from 'expo-router';
import React, { createContext, useContext, useEffect, useState } from 'react';

type AuthContextType = {
    user: any;
    signIn: (userData: any) => Promise<void>;
    signOut: () => Promise<void>;
    isLoading: boolean;
};

const AuthContext = createContext<AuthContextType>({
    user: null,
    signIn: async () => { },
    signOut: async () => { },
    isLoading: true,
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // In a real production app we would use SecureStore or hydrated state.
        // For this prototype on Expo Go, we're using memory-based state 
        // to bypass the Native Module error while preserving mock auth flows!
        setIsLoading(false);
    }, []);

    const signIn = async (userData: any) => {
        setUser(userData);
    };

    const signOut = async () => {
        setUser(null);
        router.replace('/');
    };

    return (
        <AuthContext.Provider value={{ user, signIn, signOut, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);
