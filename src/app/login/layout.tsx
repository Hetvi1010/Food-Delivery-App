'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

import PageSkeleton from '@/src/atoms/PageSkeleton';
import { useAuthStore } from '@/src/store/auth-store';

export default function LoginLayout({
    children,
}: {
    children: React.ReactNode;
}): React.JSX.Element {
    const router = useRouter();
    const { isAuthenticated, hasCompletedOnboarding } = useAuthStore();

    useEffect(() => {
        if (isAuthenticated) {
            if (hasCompletedOnboarding) {
                router.push('/app-pages/food-delivery');
            } else {
                router.push('/onboarding');
            }
        }
    }, [isAuthenticated, hasCompletedOnboarding, router]);

    if (isAuthenticated) {
        return <PageSkeleton />;
    }

    return <>{children}</>;
}
