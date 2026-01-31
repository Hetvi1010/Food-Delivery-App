export default function ProfileCard(): React.JSX.Element {
    return (
        <div className="flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm">
            <img
                src="/images/avatar.png"
                alt="User"
                className="h-14 w-14 rounded-full object-cover"
            />

            <div>
                <h2 className="font-semibold">Vishal Khadok</h2>
                <p className="text-sm text-gray-500">
                    I love fast food
                </p>
            </div>
        </div>
    );
}
