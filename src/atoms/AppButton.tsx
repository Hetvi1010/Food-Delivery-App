import { motion, MotionProps } from "framer-motion";
import { cn } from "@/src/lib/utils";
import { ButtonHTMLAttributes } from "react";

/**
 * Remove conflicting animation event props from native button
 */
type NativeButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  | "onAnimationStart"
  | "onAnimationEnd"
  | "onAnimationIteration"
>;

type AppButtonProps = NativeButtonProps &
  MotionProps & {
    children: React.ReactNode;
  };

export default function AppButton({
  children,
  className,
  ...props
}: AppButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 300 }}
      {...props}
      className={cn(
        "w-full h-12 rounded-xl bg-[#FF7A1A] text-white text-base font-semibold",
        className
      )}
    >
      {children}
    </motion.button>
  );
}
