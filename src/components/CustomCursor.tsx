import React, { useEffect, useState, useRef } from "react";
import { motion, useSpring } from "motion/react";

export const CustomCursor = () => {
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState("");
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  const mouseX = useSpring(0, { damping: 20, stiffness: 250 });
  const mouseY = useSpring(0, { damping: 20, stiffness: 250 });

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX - 4}px, ${e.clientY - 4}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${e.clientX - 16}px, ${e.clientY - 16}px, 0)`;
      }
    };

    const handleHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const hoverable = target.closest("button, a, .hover-trigger");
      const imageHover = target.closest("img, .image-trigger");

      if (hoverable) {
        setHovering(true);
        setLabel("GRAB");
      } else if (imageHover) {
        setHovering(true);
        setLabel("VIEW");
      } else {
        setHovering(false);
        setLabel("");
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleHover);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleHover);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      <div ref={cursorRef} className="custom-cursor hidden md:block" />
      <div 
        ref={ringRef} 
        className={`custom-cursor-ring hidden md:flex items-center justify-center overflow-hidden ${hovering ? "hovering" : ""}`}
      >
        {hovering && (
          <motion.span 
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[10px] font-mono font-bold text-primary"
          >
            {label}
          </motion.span>
        )}
      </div>
    </>
  );
};
