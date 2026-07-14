import { createContext, useContext, useEffect, useState } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import { supabase } from './supabase';

interface AuthContextType {
    session: Session | null;
    user: User | null;
    loading: boolean;
    signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
    session: null,
    user: null,
    loading: true,
    signOut: async () => { },
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    // Check for demo session first (synchronously)
    const demoSession = typeof window !== 'undefined' ? localStorage.getItem('demo_session') : null;
    let initialSession: Session | null = null;
    let initialUser: User | null = null;

    if (demoSession) {
        try {
            const parsed = JSON.parse(demoSession);
            initialSession = parsed;
            initialUser = parsed.user;
        } catch (e) {
            console.error('Failed to parse demo session', e);
        }
    }

    const [session, setSession] = useState<Session | null>(initialSession);
    const [user, setUser] = useState<User | null>(initialUser);
    const [loading, setLoading] = useState(!demoSession); // Only loading if no demo session

    useEffect(() => {
        // If we already have a demo session, skip Supabase
        if (initialSession) {
            return;
        }

        // Otherwise try Supabase
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session);
            setUser(session?.user ?? null);
            setLoading(false);
        });

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session);
            setUser(session?.user ?? null);
            setLoading(false);
        });

        return () => subscription.unsubscribe();
    }, []);

    const signOut = async () => {
        localStorage.removeItem('demo_session');
        await supabase.auth.signOut();
    };

    return (
        <AuthContext.Provider value={{ session, user, loading, signOut }}>
            {children}
        </AuthContext.Provider>
    );
};
