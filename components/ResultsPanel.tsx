"use client";

import { motion } from "framer-motion";
import { CGPAResult } from "@/lib/types";
import { CGPACard } from "./CGPACard";
import { GradeCard } from "./GradeCard";
import { PercentageCard } from "./PercentageCard";

interface ResultsPanelProps {
  result: CGPAResult;
}

export const ResultsPanel = ({ result }: ResultsPanelProps) => {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="w-full mt-12 mb-12 relative print-page-break"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <CGPACard result={result} />
        <GradeCard result={result} />
        <PercentageCard result={result} />
      </div>
    </motion.section>
  );
};
