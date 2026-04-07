"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CGPAResult } from "@/lib/types";

export const GradeCard = ({ result }: { result: CGPAResult }) => {
  const hasGrade = result.tier !== null;

  return (
    <div className="relative flex flex-col items-center justify-center p-8 bg-surface-2 rounded-2xl border border-border shadow-lg overflow-hidden h-full min-h-[280px]">
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.03] transition-colors duration-500"
        style={{ backgroundColor: hasGrade ? result.tier!.hex : 'transparent' }}
      />
      
      <div className="z-10 h-32 flex items-center justify-center relative w-full mb-4">
        <AnimatePresence mode="wait">
          {hasGrade ? (
            <motion.div
              key={result.tier!.letter}
              initial={{ opacity: 0, y: -20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.8 }}
              transition={{ duration: 0.4 }}
              className={`font-display font-bold text-8xl drop-shadow-lg ${result.tier!.color}`}
            >
              {result.tier!.letter}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-ink-faint font-display font-medium text-6xl"
            >
              —
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="z-10 text-center">
        <h3 className="text-ink-muted text-sm uppercase tracking-widest font-semibold mb-2">MAKAUT Grade</h3>
        {hasGrade ? (
          <div className="text-ink font-medium mt-1">
            {result.tier!.name}
          </div>
        ) : (
          <div className="h-6 mt-1" />
        )}
      </div>
    </div>
  );
};
