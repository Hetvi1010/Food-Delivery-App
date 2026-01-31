'use client';

import { motion } from 'framer-motion';

import HomeHeader from '@/src/components/sections/SectionHeader';
import CategoriesSection from '@/src/components/sections/CategoriesSection';
import FeaturedRestaurantsSection from '@/src/components/sections/FeaturedRestaurant';
import OpenRestaurantsSection from '@/src/components/sections/OpenRestaurantsSection';

export default function HomeContainer(): React.JSX.Element {
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="min-h-screen bg-[#FFF6EE]"
        >
            <div className="mx-auto max-w-8xl px-6 py-6 space-y-10">
                <HomeHeader />
                <CategoriesSection />
                <FeaturedRestaurantsSection />
                <OpenRestaurantsSection />
            </div>
        </motion.div>
    );
}
