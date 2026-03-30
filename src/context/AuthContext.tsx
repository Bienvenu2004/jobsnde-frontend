import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authService } from '../services/authService';
import { profileService } from '../services/profileService';
import { UserRole } from '../interfaces/auth';
import { UserProfile } from '../interfaces/profile';

interface AuthContextType {
    user: UserProfile | null;
    isAuthenticated: boolean;
    loading: boolean;
    login: (email: string, role: UserRole) => Promise<void>;
    logout: () => Promise<void>;
    refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchProfile = useCallback(async (email: string, role: UserRole) => {
        try {
            if (role === UserRole.RECRUITER) {
                const response = await profileService.getCurrentRecruiterProfile();
                if (response.success && response.data) {
                    setUser({
                        email,
                        role,
                        firstName: response.data.firstName,
                        lastName: response.data.lastName,
                        profilePhotoUrl: response.data.profilePhoto?.url
                    });
                }
            } else {
                const response = await profileService.getCurrentJobSeekerProfile();
                if (response.success && response.data) {
                    setUser({
                        email,
                        role,
                        firstName: response.data.firstName,
                        lastName: response.data.lastName,
                        profilePhotoUrl: response.data.profilePhoto?.url
                    });
                }
            }
        } catch (error) {
            console.error('Failed to fetch profile:', error);
            // Even if profile fetch fails, we know the email and role from local storage/login
            setUser({ email, role });
        }
    }, []);

    const checkAuth = useCallback(async () => {
        setLoading(true);
        const savedEmail = localStorage.getItem('hjp_user_email');
        const savedRole = localStorage.getItem('hjp_user_role') as UserRole;

        if (savedEmail && savedRole) {
            await fetchProfile(savedEmail, savedRole);
        }
        setLoading(false);
    }, [fetchProfile]);

    useEffect(() => {
        checkAuth();
    }, [checkAuth]);

    const login = async (email: string, role: UserRole) => {
        localStorage.setItem('hjp_user_email', email);
        localStorage.setItem('hjp_user_role', role);
        await fetchProfile(email, role);
    };

    const logout = async () => {
        try {
            await authService.logout();
        } catch (error) {
            console.error('Logout API failed:', error);
        } finally {
            localStorage.removeItem('hjp_user_email');
            localStorage.removeItem('hjp_user_role');
            setUser(null);
        }
    };

    const refreshProfile = async () => {
        if (user) {
            await fetchProfile(user.email, user.role);
        }
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, loading, login, logout, refreshProfile }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
