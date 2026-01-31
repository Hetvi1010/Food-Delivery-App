'use client';

import {
    Home,
    User,
    ShoppingBag,
    Heart,
    Bell,
    Settings,
    LogOut,
} from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';

const navItems = [
    { label: 'Home', icon: Home, path: '/home' },
    { label: 'Profile', icon: User, path: '/profile' },
    { label: 'Orders', icon: ShoppingBag, path: '/orders' },
    { label: 'Favourites', icon: Heart, path: '/favourites' },
    { label: 'Notifications', icon: Bell, path: '/notifications' },
    { label: 'Settings', icon: Settings, path: '/settings' },
];

export default function Sidebar(): React.JSX.Element {
    const pathname = usePathname();
    const router = useRouter();

    return (
        <aside className="hidden lg:flex h-screen w-64 flex-col border-r bg-linear-to-b from-orange-50 via-white to-white">
            
            {/* Logo / Brand */}
            <div className="px-6 py-5 text-xl font-semibold text-orange-500">
                FoodApp
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-1 px-3">
                {navItems.map((item) => {
                    const active = pathname === item.path;
                    const Icon = item.icon;

                    return (
                        <button
                            key={item.label}
                            onClick={() => router.push(item.path)}
                            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                                active
                                    ? 'bg-orange-100 text-orange-600'
                                    : 'text-gray-600 hover:bg-gray-100'
                            }`}
                        >
                            <Icon size={18} />
                            {item.label}
                        </button>
                    );
                })}
            </nav>

            {/* Footer / Logout */}
            <div className="px-3 py-4">
                <button
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-500 hover:bg-red-50 transition"
                >
                    <LogOut size={18} />
                    Log Out
                </button>
            </div>
        </aside>
    );
}
