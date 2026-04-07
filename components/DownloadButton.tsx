"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Download } from "lucide-react";

export const DownloadButton = () => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full flex justify-center mb-16 print-hide">
      <motion.button
        onClick={handlePrint}
        whileHover={{ scale: 1.05, filter: "brightness(1.1)" }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan text-white shadow-lg shadow-brand-indigo/25 transition-all outline-none focus:ring-4 focus:ring-brand-cyan/30"
      >
        <Download className="w-5 h-5" />
        <span className="font-display font-semibold text-lg">Download Report</span>
      </motion.button>
    </div>
  );
};
