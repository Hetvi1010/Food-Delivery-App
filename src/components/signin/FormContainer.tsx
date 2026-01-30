export default function FormContainer({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-white flex items-center justify-center">
            <div className="grid w-full max-w-8xl grid-cols-1 lg:grid-cols-2 gap-26 px-12">
                
                {/* LEFT – IMAGE */}
                <div className="hidden lg:flex right-20 flex-col items-center justify-center text-center">
                    <div className="rounded-3xl bg-white p-6 shadow-lg">
                        <img
                            src="/images/auth-illustration.jpg"
                            alt="All your favorites"
                            className="w-120 h-auto"
                        />
                    </div>

                    <h2 className="mt-8 text-xl font-semibold text-gray-900">
                        All your favorites
                    </h2>

                    <p className="mt-2 max-w-sm text-sm text-gray-500">
                        Get all your loved foods in one place, you just place
                        the order and we do the rest
                    </p>
                </div>

                {/* RIGHT – FORM */}
                <div className="flex items-center justify-center">
                    <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-lg">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
