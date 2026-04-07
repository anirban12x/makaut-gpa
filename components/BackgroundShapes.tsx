"use client";

import { motion } from "framer-motion";

export const BackgroundShapes = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
      {/* 4. Grid Pattern */}
      <svg className="absolute inset-0 opacity-[0.03]" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="gridPattern" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#gridPattern)" />
      </svg>

      {/* 1. Large Hexagons */}
      <motion.div
        className="absolute -top-32 -left-32 opacity-[0.06] text-brand-purple"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 30, ease: "linear" }}
      >
        <svg width="400" height="400" viewBox="0 0 100 100" fill="currentColor">
          <polygon points="50,5 93,25 93,75 50,95 7,75 7,25" />
        </svg>
      </motion.div>

      <motion.div
        className="absolute -bottom-32 -right-32 opacity-[0.06] text-brand-indigo"
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 35, ease: "linear" }}
      >
        <svg width="500" height="500" viewBox="0 0 100 100" fill="currentColor">
          <polygon points="50,5 93,25 93,75 50,95 7,75 7,25" />
        </svg>
      </motion.div>

      {/* 2. Orbiting Rings */}
      <motion.div
        className="absolute top-1/4 right-1/4 opacity-[0.05] text-brand-cyan"
        animate={{ y: [0, -30, 0], rotate: 360 }}
        transition={{ y: { repeat: Infinity, duration: 8, ease: "easeInOut" }, rotate: { repeat: Infinity, duration: 40, ease: "linear" } }}
      >
        <svg width="200" height="200" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4">
          <circle cx="50" cy="50" r="45" strokeDasharray="10 5" />
        </svg>
      </motion.div>

      <motion.div
        className="absolute bottom-1/3 left-1/4 opacity-[0.05] text-brand-pink"
        animate={{ y: [0, 40, 0], rotate: -360 }}
        transition={{ y: { repeat: Infinity, duration: 10, ease: "easeInOut" }, rotate: { repeat: Infinity, duration: 45, ease: "linear" } }}
      >
        <svg width="150" height="150" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="6">
          <circle cx="50" cy="50" r="40" />
        </svg>
      </motion.div>

      {/* 3. Scattered Triangles */}
      <motion.div
        className="absolute top-1/2 left-10 opacity-[0.05] text-brand-amber"
        animate={{ y: [0, -20, 0], rotate: 360 }}
        transition={{ y: { repeat: Infinity, duration: 6, ease: "easeInOut" }, rotate: { repeat: Infinity, duration: 15, ease: "linear" } }}
      >
        <svg width="80" height="80" viewBox="0 0 100 100" fill="currentColor">
          <polygon points="50,10 90,90 10,90" />
        </svg>
      </motion.div>
      
      <motion.div
        className="absolute top-20 right-1/3 opacity-[0.05] text-brand-lime"
        animate={{ y: [0, 30, 0], rotate: -360 }}
        transition={{ y: { repeat: Infinity, duration: 7, ease: "easeInOut" }, rotate: { repeat: Infinity, duration: 18, ease: "linear" } }}
      >
        <svg width="60" height="60" viewBox="0 0 100 100" fill="currentColor">
          <polygon points="50,10 90,90 10,90" />
        </svg>
      </motion.div>

      <motion.div
        className="absolute bottom-20 right-1/2 opacity-[0.05] text-brand-amber"
        animate={{ y: [0, -25, 0], rotate: 360 }}
        transition={{ y: { repeat: Infinity, duration: 9, ease: "easeInOut" }, rotate: { repeat: Infinity, duration: 20, ease: "linear" } }}
      >
        <svg width="40" height="40" viewBox="0 0 100 100" fill="currentColor">
          <polygon points="50,10 90,90 10,90" />
        </svg>
      </motion.div>

    </div>
  );
};
