'use client';

import { motion } from 'framer-motion';

export default function AppLoadingScreen(): React.JSX.Element {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#FFF6EE]">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center gap-4"
            >
                {/* Logo / Brand */}
                <div className="text-2xl font-semibold text-orange-500">
                    Food Delivery
                </div>

                {/* Spinner */}
                <motion.div
                    className="h-8 w-8 rounded-full border-2 border-orange-500 border-t-transparent"
                    animate={{ rotate: 360 }}
                    transition={{
                        repeat: Infinity,
                        duration: 1,
                        ease: 'linear',
                    }}
                />

                <p className="text-sm text-gray-500">
                    Preparing your experience…
                </p>
            </motion.div>
        </div>
    );
}
