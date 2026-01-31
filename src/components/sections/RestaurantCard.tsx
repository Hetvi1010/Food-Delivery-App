import { motion } from 'framer-motion';
import { Star, Clock } from 'lucide-react';

export default function RestaurantCard({
    name,
    image,
    tags,
    rating,
    time,
}: any) {
    return (
        <motion.div
            whileHover={{ y: -6, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300 }}
            className="overflow-hidden rounded-2xl bg-white shadow-sm cursor-pointer"
        >
            <img
                src={image}
                alt={name}
                className="h-40 w-full object-cover"
            />

            <div className="p-4 space-y-2">
                <h4 className="font-semibold">{name}</h4>
                <p className="text-xs text-gray-500">{tags}</p>

                <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                        <Star size={14} className="text-orange-500" />
                        {rating}
                    </div>
                    <div className="flex items-center gap-1 text-gray-500">
                        <Clock size={14} />
                        {time}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
