import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export const Loader = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setIsVisible(false), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[9999] bg-background flex flex-col items-center justify-center"
        >
          <div className="relative mb-8">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl font-display text-muted"
            >
              SCRAPDEALER
            </motion.h1>
            <motion.div 
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${progress}%` }}
            >
              <h1 className="text-6xl md:text-8xl font-display text-primary whitespace-nowrap">
                SCRAPDEALER
              </h1>
            </motion.div>
          </div>

          <div className="w-64 h-1 bg-muted rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
            />
          </div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 font-mono text-xs text-muted-foreground tracking-widest"
          >
            MOLTEN METAL POURING... {progress}%
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
