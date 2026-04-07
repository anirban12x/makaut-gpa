"use client";

import { motion } from "framer-motion";
import { CGPAResult } from "@/lib/types";
import { AnimatedCounter } from "./AnimatedCounter";

export const PercentageCard = ({ result }: { result: CGPAResult }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative flex flex-col items-center justify-center p-8 bg-surface-2 rounded-3xl border border-border/60 shadow-[0_8px_32px_rgba(0,0,0,0.4)] overflow-hidden h-full min-h-[320px] lg:col-span-1"
    >
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-[0.08]"
        style={{ background: `radial-gradient(circle at center, #F59E0B 0%, transparent 60%)` }}
      />

      {/* Decorative Wave/Graph Icon Background */}
      <svg className="absolute inset-x-0 bottom-0 z-0 w-full opacity-5 pointer-events-none" viewBox="0 0 100 40" preserveAspectRatio="none">
        <path d="M0,40 L0,20 Q25,30 50,20 T100,20 L100,40 Z" fill="#F59E0B" />
        <path d="M0,40 L0,10 Q25,25 50,15 T100,5 L100,40 Z" fill="#F59E0B" opacity="0.5" />
      </svg>
      
      <div className="z-10 h-48 flex items-center justify-center w-full mb-6 relative">
        {/* Glow behind text */}
        <div className="absolute inset-0 bg-brand-amber/10 blur-3xl rounded-full" />
        
        <div className="font-display font-black text-6xl text-brand-amber drop-shadow-[0_4px_12px_rgba(245,158,11,0.4)] tracking-tighter" style={{ textShadow: "0 0 24px rgba(245,158,11,0.5)" }}>
          {result.percentage !== null ? (
            <div className="flex items-baseline justify-center">
              <span className="text-4xl text-brand-amber/80 mr-1 font-bold">~</span>
              <AnimatedCounter value={result.percentage} decimals={2} />
              <span className="text-4xl ml-1 font-bold">%</span>
            </div>
          ) : (
            <span className="text-ink-faint drop-shadow-none">—</span>
          )}
        </div>
      </div>

      <div className="z-10 text-center flex flex-col items-center">
        <h3 className="text-ink-muted text-sm uppercase tracking-widest font-bold mb-3 drop-shadow-md">Approximate Eqv.</h3>
        
        <div className="px-4 py-2 bg-surface-3/50 rounded-xl border border-border/50 shadow-inner backdrop-blur-sm max-w-[220px]">
          <p className="text-ink-muted text-[11px] leading-relaxed">
            <span className="text-brand-amber font-semibold">Formula:</span> <span className="font-mono text-[10px] bg-surface-4 px-1 py-0.5 rounded text-ink">(CGPA - 0.75) * 10</span>
          </p>
          <div className="h-px w-full bg-border/50 my-1.5" />
          <p className="text-ink-faint text-[9px] leading-tight">
            Approximate only. MAKAUT does not officially award percentage or division degrees.
          </p>
        </div>
      </div>
    </motion.div>
  );
};
