import { motion } from 'framer-motion';

type Props = {
    image: string;
    title: string;
    desc: string;
};

export default function OnboardingSlide({
    image,
    title,
    desc,
}: Props): React.JSX.Element {
    return (
        <div className="space-y-6">
            <motion.img
                src={image}
                alt={title}
                className="mx-auto w-72"
                animate={{ y: [0, -10, 0] }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />

            <h1 className="text-2xl font-semibold text-gray-900">
                {title}
            </h1>

            <p className="text-gray-500 text-base leading-relaxed">
                {desc}
            </p>
        </div>
    );
}
