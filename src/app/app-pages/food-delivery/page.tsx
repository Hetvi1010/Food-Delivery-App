'use client';

import AppShell from '@/src/components/layout/AppShell';
import HomeContainer from '@/src/components/sections/SectionContainer';

export default function HomePage(): React.JSX.Element {
    return (
        <AppShell>
            <HomeContainer />
        </AppShell>
    );
}
