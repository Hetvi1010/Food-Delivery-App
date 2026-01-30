import { motion } from "framer-motion";

export default function OTPInput() {
    return (
        <div className="flex justify-center gap-3 mt-6">
            {Array.from({ length: 4 }).map((_, i) => (
                <motion.input
                    key={i}
                    maxLength={1}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="h-12 w-12 rounded-xl bg-slate-100 text-center text-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
            ))}
        </div>
    );
}
