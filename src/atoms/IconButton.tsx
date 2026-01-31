'use client';

import { ReactNode } from 'react';
import { Button } from '@/src/components/ui/button';

export default function IconButton({
    icon,
    badge,
}: {
    icon: ReactNode;
    badge?: number;
}) {
    return (
        <div className="relative">
            <Button size="icon" variant="secondary" className="rounded-full">
                {icon}
            </Button>
            {badge && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
                    {badge}
                </span>
            )}
        </div>
    );
}
