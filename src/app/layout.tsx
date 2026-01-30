import type { Metadata } from 'next';
import { Inter, Roboto } from 'next/font/google';

import {
    BadgeAlertIcon,
    BadgeCheckIcon,
    BadgeInfoIcon,
    TriangleAlertIcon,
} from 'lucide-react';
import { Toaster } from 'sonner';

import ScrollToTop from '@/src/atoms/ScrollToTop';
import AppQueryClientProvider from '@/src/components/layout/AppQueryClientProvider';
import { TooltipProvider } from '@/src/components/ui/tooltip';

import './globals.css';

const roboto = Roboto({
    subsets: ['latin'],
    weight: ['100', '200', '300', '400', '500', '700', '800', '900'],
    variable: '--font-roboto',
});

const inter = Inter({
    subsets: ['latin'],
    weight: ['100', '200', '300', '400', '500', '700', '800', '900'],
    variable: '--font-inter',
});

export const metadata: Metadata = {
    title: 'Food Delivery Web App',
    description: 'Modern food delivery web application',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}): React.JSX.Element {
    return (
        <html lang="en">
            <body
                className={`${roboto.variable} ${inter.variable} bg-white text-slate-900 antialiased`}
            >
                <AppQueryClientProvider>
                    <TooltipProvider>{children}</TooltipProvider>
                </AppQueryClientProvider>

                <Toaster
                    position="top-center"
                    icons={{
                        success: (
                            <BadgeCheckIcon className="text-green-500" />
                        ),
                        error: (
                            <BadgeAlertIcon className="text-red-500" />
                        ),
                        warning: (
                            <TriangleAlertIcon className="text-yellow-500" />
                        ),
                        info: <BadgeInfoIcon className="text-blue-500" />,
                    }}
                />

                <ScrollToTop />
            </body>
        </html>
    );
}
