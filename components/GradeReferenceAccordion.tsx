"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { GRADE_SCALE } from "@/lib/constants";

export const GradeReferenceAccordion = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full mb-12 bg-surface-2 border border-border rounded-xl overflow-hidden shadow-sm pt-4 print-hide">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="accordion-toggle w-full px-6 py-4 flex items-center justify-between text-left focus:outline-none focus:bg-surface-3 transition-colors"
        aria-expanded={isOpen}
      >
        <span className="font-display font-semibold text-lg text-ink">MAKAUT Grading Scale</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown className="w-5 h-5 text-ink-muted" />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="p-6 pt-2 border-t border-border/50">
              <div className="overflow-x-auto rounded-lg border border-border">
                <table className="w-full text-left text-sm whitespace-nowrap">
                  <thead className="bg-surface-3 text-ink-muted uppercase tracking-wider text-xs">
                    <tr>
                      <th className="px-4 py-3">Grade</th>
                      <th className="px-4 py-3">Description</th>
                      <th className="px-4 py-3 text-center">Score Range</th>
                      <th className="px-4 py-3 text-center">Points</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50 bg-surface-1">
                    {GRADE_SCALE.map((grade: any) => (
                      <tr key={grade.letter}>
                        <td className="px-4 py-3">
                          <span 
                            className="inline-flex items-center justify-center w-8 h-8 rounded-full font-bold font-display"
                            style={{ backgroundColor: `${grade.hex}22`, color: grade.hex }}
                          >
                            {grade.letter}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-medium text-ink">{grade.name}</td>
                        <td className="px-4 py-3 text-center tabular-nums text-ink-muted">
                          {grade.min === -1 ? '—' : `${grade.min} - ${grade.max}`}
                        </td>
                        <td className="px-4 py-3 text-center tabular-nums font-semibold text-ink">
                          {grade.points}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-4 space-y-1.5 text-xs text-ink-faint">
                <p><strong>Note 1:</strong> No class division or percentage is officially awarded by MAKAUT.</p>
                <p><strong>Note 2:</strong> Result status — <strong>X</strong>: Not eligible for semester promotion or degree. <strong>XP</strong>: Eligible for promotion with backlogs. <strong>P</strong>: Passed and promoted.</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
