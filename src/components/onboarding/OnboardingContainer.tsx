'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';

import AppButton from '@/src/atoms/AppButton';
import { useAuthStore } from '@/src/store/auth-store';
import OnboardingSlide from './OnboardingSlide';
import AppLoadingScreen from '@/src/atoms/AppLoadingScreen';

const slides = [
    {
        image: '/images/onboarding-1.png',
        title: 'All your favorites',
        desc: 'Get all your loved foods in one place',
    },
    {
        image: '/images/onboarding-2.png',
        title: 'Order from chosen chef',
        desc: 'Choose your chef and place order easily',
    },
    {
        image: '/images/onboarding-3.png',
        title: 'Free delivery offers',
        desc: 'Enjoy free delivery on first orders',
    },
];

const variants = {
    enter: (direction: number) => ({
        x: direction > 0 ? 100 : -100,
        opacity: 0,
    }),
    center: {
        x: 0,
        opacity: 1,
    },
    exit: (direction: number) => ({
        x: direction > 0 ? -100 : 100,
        opacity: 0,
    }),
};

export default function OnboardingContainer(): React.JSX.Element {
    const [index, setIndex] = useState(0);
    const [direction, setDirection] = useState(1);
    const [loading, setLoading] = useState(false);

    const router = useRouter();
    const completeOnboarding = useAuthStore(
        (s) => s.completeOnboarding
    );

    const isLast = index === slides.length - 1;

    const finishOnboarding = () => {
        completeOnboarding();
        setLoading(true);

        // Simulate app preparation
        setTimeout(() => {
            router.push('/app-pages/food-delivery');
        }, 1200);
    };

    return (
        <>
            {/* Loading Screen */}
            <AnimatePresence>
                {loading && <AppLoadingScreen />}
            </AnimatePresence>

            {/* Onboarding */}
            <div className="relative min-h-screen overflow-hidden bg-linear-to-b from-orange-50 via-white to-white flex items-center justify-center">
                
                {/* Decorative blobs */}
                <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-orange-200/40 blur-3xl" />
                <div className="absolute top-1/3 -right-40 h-96 w-96 rounded-full bg-pink-200/40 blur-3xl" />

                <div className="relative z-10 w-full max-w-md px-6 text-center">
                    <AnimatePresence
                        initial={false}
                        custom={direction}
                        mode="wait"
                    >
                        <motion.div
                            key={index}
                            custom={direction}
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{
                                x: {
                                    type: 'spring',
                                    stiffness: 300,
                                    damping: 30,
                                },
                                opacity: { duration: 0.2 },
                            }}
                        >
                            <OnboardingSlide {...slides[index]} />
                        </motion.div>
                    </AnimatePresence>

                    {/* Dots */}
                    <div className="flex justify-center gap-2 mt-8">
                        {slides.map((_, i) => (
                            <span
                                key={i}
                                className={`h-2.5 w-2.5 rounded-full transition-all ${
                                    i === index
                                        ? 'bg-orange-500 scale-110'
                                        : 'bg-gray-300'
                                }`}
                            />
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="mt-10 space-y-4">
                        <AppButton
                            onClick={() => {
                                if (!isLast) {
                                    setDirection(1);
                                    setIndex(index + 1);
                                } else {
                                    finishOnboarding();
                                }
                            }}
                        >
                            {isLast ? 'GET STARTED' : 'NEXT'}
                        </AppButton>

                        <button
                            className="text-sm text-gray-400 hover:text-gray-600 transition"
                            onClick={finishOnboarding}
                        >
                            Skip
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}
