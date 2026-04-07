"use client";

import { useEffect, useState } from "react";
import { animate, useMotionValue, useTransform, motion } from "framer-motion";

interface AnimatedCounterProps {
  value: number | null;
  decimals?: number;
  className?: string;
  prefix?: string;
  suffix?: string;
}

export const AnimatedCounter = ({ value, decimals = 0, className = "", prefix = "", suffix = "" }: AnimatedCounterProps) => {
  const numericValue = value === null ? 0 : value;
  const count = useMotionValue(numericValue);
  const rounded = useTransform(count, (latest) => latest.toFixed(decimals));
  
  const [hasValue, setHasValue] = useState(value !== null);

  useEffect(() => {
    setHasValue(value !== null);
    if (value !== null) {
      animate(count, value, { duration: 0.5, ease: "easeOut" });
    }
  }, [value, count]);

  if (!hasValue) {
    return <span className={className}>—</span>;
  }

  return (
    <span className={className}>
      {prefix}<motion.span>{rounded}</motion.span>{suffix}
    </span>
  );
};
