import ProfileMenuItem from './ProfileMenu';

type Item = {
    label: string;
    icon: string;
    danger?: boolean;
};

export default function ProfileSection({
    items,
}: {
    items: Item[];
}): React.JSX.Element {
    return (
        <div className="rounded-2xl bg-white shadow-sm divide-y">
            {items.map((item) => (
                <ProfileMenuItem
                    key={item.label}
                    {...item}
                />
            ))}
        </div>
    );
}
