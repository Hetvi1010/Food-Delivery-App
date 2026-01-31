import Sidebar from './Sidebar';

export default function AppShell({
    children,
}: {
    children: React.ReactNode;
}): React.JSX.Element {
    return (
        <div className="flex min-h-screen bg-[#FFF6EE]">
            <Sidebar />
            <main className="flex-1">
                {children}
            </main>
        </div>
    );
}
