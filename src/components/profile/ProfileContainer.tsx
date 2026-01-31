import ProfileHeader from './ProfileHeader';
import ProfileCard from './ProfileCard';
import ProfileSection from './ProfileSection';

export default function ProfileContainer(): React.JSX.Element {
    return (
        <div className="min-h-screen bg-[#FFF6EE] flex justify-center px-4 py-6">
            <div className="w-full max-w-sm space-y-6">
                <ProfileHeader />
                <ProfileCard />

                <ProfileSection
                    items={[
                        { label: 'Personal Info', icon: 'user' },
                        { label: 'Addresses', icon: 'map' },
                    ]}
                />

                <ProfileSection
                    items={[
                        { label: 'Cart', icon: 'shopping-cart' },
                        { label: 'Favourite', icon: 'heart' },
                        { label: 'Notifications', icon: 'bell' },
                        { label: 'Payment Method', icon: 'credit-card' },
                    ]}
                />

                <ProfileSection
                    items={[
                        { label: 'FAQs', icon: 'help' },
                        { label: 'User Reviews', icon: 'star' },
                        { label: 'Settings', icon: 'settings' },
                    ]}
                />

                <ProfileSection
                    items={[
                        { label: 'Log Out', icon: 'logout', danger: true },
                    ]}
                />
            </div>
        </div>
    );
}
