"use client";

import { Info } from "lucide-react";
import { SemesterRow } from "./SemesterRow";
import { Tooltip } from "./Tooltip";
import { SemesterData } from "@/lib/types";

interface SemesterTableProps {
  semesters: SemesterData[];
  calculateUpTo: number | null;
  onGpaChange: (index: number, val: number | null) => void;
  creditIndices: number[];
}

export const SemesterTable = ({ semesters, calculateUpTo, onGpaChange, creditIndices }: SemesterTableProps) => {
  return (
    <div className="w-full bg-surface-2 border border-border shadow-xl rounded-xl overflow-x-auto relative">
      <table className="w-full text-left border-collapse min-w-[600px] print-table">
        <thead className="bg-surface-3 border-b border-border text-ink-muted text-sm font-display uppercase tracking-wider">
          <tr>
            <th className="w-1 border-hidden p-0"></th> {/* spacer for left border */}
            <th scope="col" className="px-4 py-4 font-semibold text-left">Semester</th>
            <th scope="col" className="px-4 py-4 font-semibold text-center">
              <div className="flex items-center justify-center gap-1.5">
                Sem GPA
                <span className="print-hide">
                  <Tooltip content="Enter your Semester GPA as shown on your MAKAUT marksheet. Scale: 0.00 to 10.00.">
                    <Info className="w-4 h-4 text-ink-faint hover:text-ink transition-colors cursor-help" />
                  </Tooltip>
                </span>
              </div>
            </th>
            <th scope="col" className="px-4 py-4 font-semibold text-center">Total Credits</th>
            <th scope="col" className="px-4 py-4 font-semibold text-center">
              <div className="flex items-center justify-center gap-1.5">
                Credit Index
                <span className="print-hide">
                  <Tooltip content="Calculated as: round(Sem GPA × Total Credits).">
                    <Info className="w-4 h-4 text-ink-faint hover:text-ink transition-colors cursor-help" />
                  </Tooltip>
                </span>
              </div>
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/50">
          {semesters.map((sem, idx) => {
            const isActive = calculateUpTo !== null && idx < calculateUpTo;
            return (
              <SemesterRow 
                key={sem.id}
                index={idx}
                data={sem}
                isActive={isActive}
                creditIndex={creditIndices[idx]}
                onGpaChange={(val) => onGpaChange(idx, val)}
              />
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
