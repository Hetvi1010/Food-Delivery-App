'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

import PageSkeleton from '@/src/atoms/PageSkeleton';
import { useAuthStore } from '@/src/store/auth-store';

export default function Home(): React.JSX.Element {
    const router = useRouter();
    const { isAuthenticated, hasCompletedOnboarding } = useAuthStore();

    useEffect(() => {
        if (!isAuthenticated) {
            router.push('/login');
        } else if (!hasCompletedOnboarding) {
            router.push('/onboarding');
        } else {
            router.push('/dashboard');
        }
    }, [isAuthenticated, hasCompletedOnboarding, router]);

    return <PageSkeleton />;
}
