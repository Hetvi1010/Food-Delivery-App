import { ArrowLeft, MoreVertical } from 'lucide-react';

export default function ProfileHeader(): React.JSX.Element {
    return (
        <div className="flex items-center justify-between">
            <button className="rounded-full bg-white p-2 shadow-sm">
                <ArrowLeft size={18} />
            </button>

            <h1 className="font-semibold">Profile</h1>

            <button className="rounded-full bg-white p-2 shadow-sm">
                <MoreVertical size={18} />
            </button>
        </div>
    );
}
