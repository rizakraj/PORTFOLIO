import { motion } from "motion/react";
import { useEffect } from "react";
import logoImg from "figma:asset/dd624b55204fae1c76859de92cbf4879d9783354.png";

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    // Show the logo for a bit before fading out
    const timer = setTimeout(() => {
      onComplete();
    }, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#D6D6D6]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <motion.img
        src={logoImg}
        alt="Rizak Raj Calligraphy"
        className="w-[min(80vw,400px)] object-contain mix-blend-multiply"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 1.2, ease: "easeOut" }}
      />
    </motion.div>
  );
}
