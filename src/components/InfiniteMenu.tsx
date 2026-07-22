import React from "react";
import { motion } from "motion/react";
import { MATERIALS } from "../constants";

export const InfiniteMenu = () => {
  return (
    <div className="w-full overflow-hidden bg-surface py-12 border-y border-muted relative">
      <div className="flex whitespace-nowrap">
        <motion.div 
          animate={{ x: [0, -1920] }}
          transition={{ 
            duration: 40, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="flex gap-8 px-4"
        >
          {[...MATERIALS, ...MATERIALS, ...MATERIALS].map((item, idx) => (
            <div 
              key={idx}
              className="flex items-center gap-4 px-8 py-4 bg-background border border-muted rounded-full hover:border-primary transition-colors group cursor-pointer"
            >
              <div className="p-2 rounded-full bg-muted group-hover:bg-primary/20 transition-colors">
                <item.icon size={24} style={{ color: item.color }} />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-xl tracking-wider">{item.type}</span>
                <span className="font-mono text-[10px] text-muted-foreground">24+ LISTINGS</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
      
      {/* Gradient Overlays */}
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
    </div>
  );
};
