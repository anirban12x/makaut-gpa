"use client";

import { motion } from "framer-motion";
import { YearData } from "@/lib/types";
import { YGPACard } from "./YGPACard";

export const YGPASection = ({ years }: { years: YearData[] }) => {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="w-full mb-12 print-page-break"
    >
      <h2 className="font-display font-semibold text-2xl mb-6 text-transparent bg-clip-text bg-gradient-to-r from-ink to-ink-muted print:text-black print:bg-none">
        Year-wise GPA
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {years.map((yd) => (
          <YGPACard key={yd.year} data={yd} />
        ))}
      </div>
    </motion.section>
  );
};
