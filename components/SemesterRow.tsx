"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { SemesterData } from "@/lib/types";
import { AnimatedCounter } from "./AnimatedCounter";
import { Lock } from "lucide-react";

interface SemesterRowProps {
  data: SemesterData;
  isActive: boolean;
  creditIndex: number;
  onGpaChange: (val: number | null) => void;
  index: number;
}

export const SemesterRow = ({ data, isActive, creditIndex, onGpaChange, index }: SemesterRowProps) => {
  const [errorStatus, setErrorStatus] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value;
    if (rawVal === "") {
      onGpaChange(null);
      setErrorStatus(false);
      return;
    }
    const val = parseFloat(rawVal);
    if (val > 10.0 || val < 0) {
      setErrorStatus(true);
      setErrorMsg(val > 10 ? "Must be 0.00–10.00" : "Must be positive");
      onGpaChange(val); // preserve invalid value in input but logic should clamp/ignore
    } else {
      setErrorStatus(false);
      onGpaChange(val);
    }
  };

  const isInvalidGpa = errorStatus || (data.gpa !== null && (data.gpa > 10 || data.gpa < 0));
  const isAltRow = index % 2 === 1;

  const bgClass = isAltRow ? 'bg-surface-2' : 'bg-surface-1';

  return (
    <motion.tr
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: isActive ? 1 : 0.4, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className={`relative ${bgClass} border-b border-border/50 group h-16 ${!isActive ? 'cursor-not-allowed' : ''}`}
    >
      {/* Left indicator border */}
      <td className="p-0">
         <motion.div 
            layout
            className="absolute left-0 top-0 bottom-0 w-[3px]"
            animate={{ 
              backgroundColor: isActive ? '#06B6D4' : '#2A2A45',
              boxShadow: isActive ? '0 0 8px rgba(6, 182, 212, 0.5)' : 'none'
            }}
         />
      </td>

      {/* Semester Label */}
      <td className="px-4 py-3 align-middle">
        <div className="flex items-center gap-2">
          {isActive ? null : <Lock className="w-3 h-3 text-ink-faint print-hide" />}
          <div 
            className="px-3 py-1 rounded-full text-sm font-bold inline-block"
            style={{ 
              backgroundColor: `${data.hex}33`, // 20% opacity approx
              color: data.hex
            }}
          >
            {data.label}
          </div>
        </div>
      </td>

      {/* Sem GPA Input */}
      <td className="px-4 py-3 align-middle text-center w-48">
        <div className="flex flex-col items-center justify-center relative">
          {isActive ? (
            <>
              <input
                type="number"
                min="0"
                max="10"
                step="0.01"
                placeholder="0.00"
                value={data.gpa === null ? "" : data.gpa}
                onChange={handleChange}
                className={`w-28 text-center bg-surface-3 border rounded-md py-1.5 font-body tabular-nums focus:outline-none transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] ${
                  isInvalidGpa 
                  ? 'border-brand-rose focus:ring-2 focus:ring-brand-rose/50 text-brand-rose'
                  : 'border-border focus:border-brand-purple focus:ring-2 focus:ring-brand-purple/50 text-ink'
                }`}
              />
              {isInvalidGpa && (
                <span className="absolute -bottom-5 text-[10px] text-brand-rose font-medium whitespace-nowrap">
                  {errorMsg}
                </span>
              )}
            </>
          ) : (
            <span className="text-ink-faint tabular-nums w-28 text-center inline-block py-1.5">—</span>
          )}
        </div>
      </td>

      {/* Total Credits */}
      <td className="px-4 py-3 align-middle text-center">
        {isActive ? (
          <div className="inline-flex items-center justify-center bg-surface-4 border border-border rounded-full px-3 py-1 font-body tabular-nums text-sm font-medium text-ink-muted shadow-sm">
            {data.credits}
          </div>
        ) : (
          <span className="text-ink-faint tabular-nums inline-block py-1">—</span>
        )}
      </td>

      {/* Credit Index */}
      <td className="px-4 py-3 align-middle text-center font-display">
        {isActive ? (
          <div className="text-lg font-bold text-ink drop-shadow-md">
            <AnimatedCounter value={creditIndex} decimals={0} />
          </div>
        ) : (
          <span className="text-ink-faint tabular-nums text-lg inline-block">—</span>
        )}
      </td>
    </motion.tr>
  );
};
