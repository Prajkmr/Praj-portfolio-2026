import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export default function IntroSplash({ onComplete }: { onComplete: () => void }) {
  const [isAnimating, setIsAnimating] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(false);
      setTimeout(onComplete, 500); // Wait for fade out
    }, 1500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isAnimating ? 1 : 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#020617]"
    >
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: [0.5, 1.2, 1], opacity: [0, 1, 1] }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
        className="relative"
      >
        <div className="absolute inset-0 bg-cyan-500 blur-[100px] opacity-30 rounded-full" />
        <h1 className="text-7xl md:text-9xl font-harrington tracking-wide relative z-10 flex">
          <span className="text-white">P</span>
          <span className="text-cyan-400">K</span>
        </h1>
        <motion.div 
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="absolute inset-0 border border-cyan-400 rounded-full"
        />
      </motion.div>
    </motion.div>
  );
}
