"use client";

import { motion } from "framer-motion";
import { CGPAResult } from "@/lib/types";
import { getColorForCGPA } from "@/lib/calculations";
import { AnimatedCounter } from "./AnimatedCounter";

interface CGPACardProps {
  result: CGPAResult;
}

export const CGPACard = ({ result }: CGPACardProps) => {
  const cgpaValue = result.cgpa || 0;
  
  // New larger radius
  const radius = 64; 
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference - (circumference * (cgpaValue / 10)); // max 10.0
  const colorHex = getColorForCGPA(result.cgpa);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      key={result.cgpa} // re-animate slightly on change
      className="relative flex flex-col items-center justify-center p-8 bg-surface-2 rounded-3xl border border-border/60 shadow-[0_8px_32px_rgba(0,0,0,0.4)] overflow-hidden lg:col-span-1 min-h-[320px]"
    >
      <motion.div 
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.12]"
        animate={{ background: `radial-gradient(circle at center, ${colorHex} 0%, transparent 60%)` }}
        transition={{ duration: 0.5 }}
      />
      
      <div className="relative z-10 w-48 h-48 flex items-center justify-center mb-6">
        <svg className="absolute inset-0 w-full h-full transform -rotate-90 drop-shadow-md">
          <defs>
             <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
               <feGaussianBlur stdDeviation="4" result="blur" />
               <feComposite in="SourceGraphic" in2="blur" operator="over" />
             </filter>
          </defs>
          
          {/* Inner Dashed Decorative Track */}
          <circle 
            cx="96" cy="96" r={radius - 16} 
            fill="none" 
            stroke={colorHex}
            opacity="0.2"
            strokeWidth="1.5" 
            strokeDasharray="4 4"
          />

          {/* Background Track Thick */}
          <circle 
            cx="96" cy="96" r={radius} 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="14" 
            className="text-surface-4 shadow-inner"
          />
          
          {/* Background Track Tint */}
          <circle 
            cx="96" cy="96" r={radius} 
            fill="none" 
            stroke={colorHex} 
            opacity="0.15"
            strokeWidth="14" 
          />

          {/* Animated Progress Ring */}
          <motion.circle 
            cx="96" cy="96" r={radius} 
            fill="none" 
            stroke={colorHex}
            strokeWidth="14" 
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: result.cgpa === null ? circumference : targetOffset }}
            transition={{ duration: 1.2, ease: "easeOut", type: "spring", bounce: 0.2 }}
            filter="url(#glow)"
          />
        </svg>
        
        {/* CGPA Text Center */}
        <div className="flex flex-col items-center justify-center relative">
           <div className="font-display font-black text-5xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] transition-colors duration-500 tabular-nums tracking-tight" style={{ color: colorHex, textShadow: `0 0 24px ${colorHex}80` }}>
             {result.cgpa !== null ? <AnimatedCounter value={result.cgpa} decimals={2} /> : "—"}
           </div>
        </div>
      </div>

      <div className="z-10 text-center">
        <h3 className="text-ink-muted text-sm uppercase tracking-widest font-bold mb-3 drop-shadow-md">Cumulative GPA</h3>
        {result.tier ? (
          <div className="inline-flex px-4 py-1.5 rounded-full border shadow-[inset_0_1px_2px_rgba(255,255,255,0.1)]" style={{ backgroundColor: `${colorHex}15`, borderColor: `${colorHex}30` }}>
            <span className="text-xs font-bold tracking-wide" style={{ color: colorHex }}>{result.tier.tier}</span>
          </div>
        ) : (
          <div className="h-7 mt-1" /> // spacer
        )}
      </div>
    </motion.div>
  );
};
