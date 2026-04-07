"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ConfettiProps {
  trigger: boolean;
}

export const ConfettiEffect = ({ trigger }: ConfettiProps) => {
  const [pieces, setPieces] = useState<{ id: number; x: number; color: string; rotation: number; delay: number; duration: number; type: number }[]>([]);

  useEffect(() => {
    if (trigger) {
      const colors = ['#7C3AED', '#4F46E5', '#06B6D4', '#EC4899', '#84CC16', '#F59E0B'];
      const newPieces = Array.from({ length: 50 }).map((_, i) => ({
        id: Date.now() + i,
        x: Math.random() * 100, // percentage string later
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        delay: Math.random() * 0.2,
        duration: 1.5 + Math.random() * 1.5,
        type: Math.random() > 0.5 ? 1 : 0
      }));
      setPieces(newPieces);
      
      const timer = setTimeout(() => {
        setPieces([]);
      }, 3500); // clear after animation
      
      return () => clearTimeout(timer);
    }
  }, [trigger]);

  return (
    <div className="absolute inset-x-0 top-0 pointer-events-none z-50 overflow-visible h-10 print-hide">
      <AnimatePresence>
        {pieces.map((p) => (
          <motion.div
            key={p.id}
            initial={{ top: -20, left: `${p.x}%`, opacity: 1, rotate: 0 }}
            animate={{ 
              top: 300 + Math.random() * 200, 
              left: `${p.x + (Math.random() * 20 - 10)}%`, // horizontal drift
              opacity: 0, 
              rotate: p.rotation * 3 
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: p.duration, delay: p.delay, ease: "easeOut" }}
            className={`absolute w-1.5 ${p.type ? 'h-3' : 'h-1.5'} rounded-full`}
            style={{ backgroundColor: p.color }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};
