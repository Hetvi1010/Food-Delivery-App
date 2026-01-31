import { motion } from 'framer-motion';

export default function SectionReveal({
    children,
}: {
    children: React.ReactNode;
}): React.JSX.Element {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
        >
            {children}
        </motion.div>
    );
}
