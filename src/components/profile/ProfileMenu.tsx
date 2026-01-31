import {
    User,
    MapPin,
    ShoppingCart,
    Heart,
    Bell,
    CreditCard,
    HelpCircle,
    Star,
    Settings,
    LogOut,
    ChevronRight,
} from 'lucide-react';

const icons: Record<string, React.ElementType> = {
    user: User,
    map: MapPin,
    'shopping-cart': ShoppingCart,
    heart: Heart,
    bell: Bell,
    'credit-card': CreditCard,
    help: HelpCircle,
    star: Star,
    settings: Settings,
    logout: LogOut,
};

type Props = {
    label: string;
    icon: string;
    danger?: boolean;
};

export default function ProfileMenuItem({
    label,
    icon,
    danger,
}: Props): React.JSX.Element {
    const Icon = icons[icon];

    return (
        <button
            className={`flex w-full items-center justify-between px-4 py-3 text-sm ${
                danger
                    ? 'text-red-500'
                    : 'text-gray-700'
            }`}
        >
            <div className="flex items-center gap-3">
                <span
                    className={`rounded-full p-2 ${
                        danger
                            ? 'bg-red-50'
                            : 'bg-gray-100'
                    }`}
                >
                    <Icon size={16} />
                </span>
                {label}
            </div>

            <ChevronRight size={16} className="text-gray-400" />
        </button>
    );
}
