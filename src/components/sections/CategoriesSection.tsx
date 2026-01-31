'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionReveal from '@/src/atoms/SectionReveal';

const categories = [
    { name: 'All', icon: '🔥' },
    { name: 'Hot Dog', icon: '🌭' },
    { name: 'Burger', icon: '🍔' },
    { name: 'Pizza', icon: '🍕' },
];

export default function CategoriesSection(): React.JSX.Element {
    const [active, setActive] = useState('All');

    return (
        <SectionReveal>
            {/* Header */}
            <div className="mb-3 flex items-center justify-between">
                <h3 className="font-semibold">All Categories</h3>
                <button className="text-sm text-orange-500 hover:underline">
                    See All
                </button>
            </div>

            {/* Categories */}
            <div className="flex gap-3 overflow-x-auto pb-2">
                {categories.map((cat, index) => {
                    const isActive = active === cat.name;

                    return (
                        <motion.button
                            key={cat.name}
                            onClick={() => setActive(cat.name)}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                delay: index * 0.08,
                                duration: 0.3,
                                ease: 'easeOut',
                            }}
                            whileHover={{ scale: 1.06 }}
                            whileTap={{ scale: 0.94 }}
                            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm whitespace-nowrap shadow-sm transition-colors ${
                                isActive
                                    ? 'bg-orange-100 text-orange-600'
                                    : 'bg-white text-gray-700 hover:bg-gray-100'
                            }`}
                        >
                            <span className="text-base">{cat.icon}</span>
                            {cat.name}
                        </motion.button>
                    );
                })}
            </div>
        </SectionReveal>
    );
}
