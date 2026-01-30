import { create } from 'zustand';

type AuthState = {
    isAuthenticated: boolean;
    hasCompletedOnboarding: boolean;
    login: () => void;
    completeOnboarding: () => void;
    logout: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
    isAuthenticated: false,
    hasCompletedOnboarding: false,

    login: () =>
        set({
            isAuthenticated: true,
        }),

    completeOnboarding: () =>
        set({
            hasCompletedOnboarding: true,
        }),

    logout: () =>
        set({
            isAuthenticated: false,
            hasCompletedOnboarding: false,
        }),
}));
