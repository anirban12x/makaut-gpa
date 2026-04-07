"use client";

import { motion } from "framer-motion";
import { YearData } from "@/lib/types";
import { AlertTriangle, Lock } from "lucide-react";
import { AnimatedCounter } from "./AnimatedCounter";

export const YGPACard = ({ data }: { data: YearData }) => {
  const isState1 = data.isComplete;
  const isState2 = !data.isComplete && data.isActive;
  const isState3 = !data.isActive;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: isState3 ? 0.4 : 1, scale: 1 }}
      className={`relative p-6 rounded-2xl border flex flex-col ${
        isState3 ? 'bg-surface-1 border-border/50' : 'bg-surface-2 border-border shadow-md'
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h4 className="font-display font-semibold text-lg text-ink">Year {data.year}</h4>
          <p className="text-ink-muted text-sm">Sem {data.sem1.id} + Sem {data.sem2.id}</p>
        </div>
        {isState2 && (
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-brand-amber/10 border border-brand-amber/30 rounded-md">
            <AlertTriangle className="w-3.5 h-3.5 text-brand-amber" />
            <span className="text-xs font-medium text-brand-amber">Incomplete</span>
          </div>
        )}
        {isState3 && (
          <div className="p-1.5 rounded-md bg-surface-3">
            <Lock className="w-4 h-4 text-ink-faint" />
          </div>
        )}
      </div>

      {/* Value Display */}
      <div className="flex-1 flex items-center justify-center mb-6">
        {isState1 && data.ygpa !== null && (
          <div className="font-display font-bold text-5xl text-brand-cyan drop-shadow-md">
            <AnimatedCounter value={data.ygpa} decimals={2} />
          </div>
        )}
        {isState2 && (
          <div className="font-display font-bold text-4xl text-brand-amber opacity-80">
            {data.ygpa !== null ? <AnimatedCounter value={data.ygpa} decimals={2} /> : "—"}
          </div>
        )}
        {isState3 && (
          <span className="font-display font-light text-5xl text-ink-faint">—</span>
        )}
      </div>

      {/* Sub Badges */}
      <div className="flex items-center justify-between gap-2 mt-auto pt-4 border-t border-border/50">
        <div className="flex-1 flex flex-col items-center bg-surface-3 py-1.5 rounded-lg border border-border/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.02)]">
          <span className="text-[10px] text-ink-muted uppercase tracking-wider mb-0.5" style={{ color: data.sem1.hex }}>S{data.sem1.id}</span>
          <span className="text-sm font-medium tabular-nums text-ink">
            {data.sem1.gpa !== null ? data.sem1.gpa.toFixed(2) : "—"}
          </span>
        </div>
        <div className="flex-1 flex flex-col items-center bg-surface-3 py-1.5 rounded-lg border border-border/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.02)]">
          <span className="text-[10px] text-ink-muted uppercase tracking-wider mb-0.5" style={{ color: data.sem2.hex }}>S{data.sem2.id}</span>
          <span className="text-sm font-medium tabular-nums text-ink">
            {data.sem2.gpa !== null ? data.sem2.gpa.toFixed(2) : "—"}
          </span>
        </div>
      </div>
      
      {/* Small informative note if state 2 */}
      {isState2 && (
        <div className="absolute top-2/3 left-0 right-0 text-center -translate-y-4 pointer-events-none">
          <span className="text-[10px] text-brand-amber font-medium">Partial data</span>
        </div>
      )}
    </motion.div>
  );
};
