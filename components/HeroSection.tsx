"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calculator, ShieldCheck } from "lucide-react";

export const HeroSection = () => {
  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <motion.section 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col items-center justify-center pt-16 pb-8 text-center px-4"
    >
      {/* University Badge */}
      <motion.div variants={itemVariants} className="mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surface-2 border border-border-bright shadow-[inset_0_1px_0_rgba(255,255,255,0.07)]">
          <span className="text-brand-purple">🎓</span>
          <span className="text-sm font-medium tracking-wide text-ink-muted">MAKAUT — West Bengal</span>
        </div>
      </motion.div>

      {/* Mascot */}
      <motion.div 
        variants={itemVariants}
        className="relative w-40 h-40 mb-6"
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-2xl overflow-visible">
          {/* Scroll / Diploma Left */}
          <motion.g 
            animate={{ rotate: [-2, 2, -2] }} 
            transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            transform="translate(10, 100)"
          >
            <rect x="0" y="0" width="30" height="70" rx="4" fill="#F59E0B" />
            <line x1="5" y1="15" x2="25" y2="15" stroke="#78350F" strokeWidth="2" />
            <line x1="5" y1="25" x2="25" y2="25" stroke="#78350F" strokeWidth="2" />
          </motion.g>

          {/* Calculator Right */}
          <motion.g 
            animate={{ rotate: [2, -2, 2] }} 
            transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
            transform="translate(160, 100)"
          >
            <rect x="0" y="0" width="35" height="45" rx="4" fill="#3A3A5C" />
            <rect x="5" y="5" width="25" height="10" rx="2" fill="#06B6D4" />
            <circle cx="10" cy="25" r="3" fill="#E8E8F0" />
            <circle cx="17.5" cy="25" r="3" fill="#E8E8F0" />
            <circle cx="25" cy="25" r="3" fill="#E8E8F0" />
            <circle cx="10" cy="35" r="3" fill="#E8E8F0" />
            <circle cx="17.5" cy="35" r="3" fill="#E8E8F0" />
            <circle cx="25" cy="35" r="3" fill="#7C3AED" />
          </motion.g>

          {/* Cap Base */}
          <path d="M 100 40 L 160 70 L 100 100 L 40 70 Z" fill="#4F46E5" />
          <path d="M 60 80 L 60 140 Q 100 170 140 140 L 140 80" fill="#252540" />

          {/* Face */}
          <circle cx="85" cy="115" r="8" fill="white" />
          <circle cx="85" cy="115" r="4" fill="#1A1A2E" />
          <circle cx="115" cy="115" r="8" fill="white" />
          <circle cx="115" cy="115" r="4" fill="#1A1A2E" />
          <path d="M 90 135 Q 100 145 110 135" stroke="#E8E8F0" strokeWidth="3" fill="none" strokeLinecap="round" />
          
          {/* Tassel Attachment & Tassel */}
          <circle cx="100" cy="70" r="5" fill="#F59E0B" />
          <motion.g
            animate={{ rotate: [-15, 15, -15] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            style={{ transformOrigin: "100px 70px" }}
          >
            <line x1="100" y1="70" x2="130" y2="70" stroke="#F59E0B" strokeWidth="2" />
            <line x1="130" y1="70" x2="135" y2="105" stroke="#F59E0B" strokeWidth="2" />
            <path d="M 130 105 L 140 105 L 145 120 L 125 120 Z" fill="#F59E0B" />
          </motion.g>
        </svg>
      </motion.div>

      {/* Main Heading */}
      <motion.div variants={itemVariants} className="max-w-3xl">
        <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-brand-purple via-brand-indigo to-brand-cyan print:text-black print:bg-none">
          Calculate Your MAKAUT CGPA
        </h1>
        <p className="text-ink-muted text-lg md:text-xl font-medium mb-8">
          For B.Tech CSE / IT Students — 8 Semester Credit-Weighted Calculator.
        </p>
      </motion.div>

      {/* Info Badges */}
      <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-4">
        {[
          { icon: GraduationCap, text: "8 Semesters Supported", color: "text-brand-purple", delay: 0 },
          { icon: Calculator, text: "Credit-Weighted CGPA", color: "text-brand-cyan", delay: 0.2 },
          { icon: ShieldCheck, text: "Official MAKAUT Formula", color: "text-brand-lime", delay: 0.4 },
        ].map((badge, index) => (
          <motion.div 
            key={index}
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface-1 border border-border shadow-sm text-sm font-medium"
            animate={{ y: [0, -4, 0] }}
            transition={{ repeat: Infinity, duration: 3, delay: badge.delay, ease: "easeInOut" }}
          >
            <badge.icon className={`w-4 h-4 ${badge.color}`} />
            <span className="text-ink-muted">{badge.text}</span>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
};
