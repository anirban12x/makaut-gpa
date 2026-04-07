"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RotateCcw, ChevronDown, Check } from "lucide-react";

interface ControlBarProps {
  calculateUpTo: number | null;
  setCalculateUpTo: (val: number) => void;
  onReset: () => void;
}

export const ControlBar = ({ calculateUpTo, setCalculateUpTo, onReset }: ControlBarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (val: number) => {
    setCalculateUpTo(val);
    setIsOpen(false);
  };

  return (
    <div className="sticky top-0 z-40 w-full backdrop-blur-md bg-surface-1/80 border-b border-border/50 shadow-sm print-hide mb-8 control-bar">
      <div className="max-w-5xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Left Side: Select */}
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <label className="text-ink-muted font-medium whitespace-nowrap">
            Calculate up to <span className="hidden sm:inline">→</span>
          </label>
          <div className="relative w-full sm:w-56" ref={dropdownRef}>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`w-full flex items-center justify-between bg-surface-3 border ${isOpen ? 'border-brand-purple ring-2 ring-brand-purple/50' : 'border-border-bright'} text-ink rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand-purple/50 focus:border-brand-purple shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] cursor-pointer transition-colors`}
            >
              <span className={calculateUpTo === null ? "text-ink-muted" : "text-ink"}>
                {calculateUpTo === null ? "Select semester..." : `Semester ${calculateUpTo}`}
              </span>
              <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="w-4 h-4 text-ink-muted" />
              </motion.div>
            </button>
            
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-12 left-0 w-full bg-surface-2 border border-border shadow-2xl rounded-2xl overflow-hidden z-50 p-1.5 min-w-[200px]"
                >
                  <ul className="max-h-60 overflow-y-auto w-full custom-scrollbar pr-1">
                    {Array.from({ length: 8 }, (_, i) => i + 1).map((num) => (
                      <li key={num} className="mb-0.5 last:mb-0">
                        <button
                          onClick={() => handleSelect(num)}
                          className={`w-full text-left px-3 py-2 rounded-xl flex items-center justify-between transition-colors ${
                            calculateUpTo === num
                              ? 'bg-brand-purple/20 text-brand-purple font-medium'
                              : 'text-ink-muted hover:bg-surface-3 hover:text-ink'
                          }`}
                        >
                          <span>Semester {num}</span>
                          {calculateUpTo === num && <Check className="w-4 h-4" />}
                        </button>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Side: Reset */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={onReset}
          className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2 rounded-full border border-brand-rose text-brand-rose hover:bg-brand-rose hover:text-white transition-colors duration-200"
          aria-label="Reset All"
        >
          <RotateCcw className="w-4 h-4" />
          <span className="font-medium">Reset All</span>
        </motion.button>
        
      </div>
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-border-bright to-transparent opacity-50" />
    </div>
  );
};
