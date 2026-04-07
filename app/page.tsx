"use client";

import { useState, useMemo, useEffect } from "react";
import { SemesterData, YearData } from "@/lib/types";
import { SEMESTER_CREDITS } from "@/lib/constants";
import { calculateCreditIndex, calculateYGPA, calculateCGPA } from "@/lib/calculations";

// Components
import { BackgroundShapes } from "@/components/BackgroundShapes";
import { HeroSection } from "@/components/HeroSection";
import { ControlBar } from "@/components/ControlBar";
import { SemesterTable } from "@/components/SemesterTable";
import { ResultsPanel } from "@/components/ResultsPanel";
import { YGPASection } from "@/components/YGPASection";
import { GradeReferenceAccordion } from "@/components/GradeReferenceAccordion";
import { DownloadButton } from "@/components/DownloadButton";
import { ConfettiEffect } from "@/components/ConfettiEffect";

export default function Home() {
  const [calculateUpTo, setCalculateUpTo] = useState<number | null>(null);
  const [semesters, setSemesters] = useState<SemesterData[]>(
    SEMESTER_CREDITS.map((sem: any) => ({ ...sem, gpa: null }))
  );
  
  const [hasTriggeredConfetti, setHasTriggeredConfetti] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleGpaChange = (index: number, val: number | null) => {
    setSemesters(prev => {
      const next = [...prev];
      next[index] = { ...next[index], gpa: val };
      return next;
    });
  };

  const handleReset = () => {
    setCalculateUpTo(null);
    setSemesters(SEMESTER_CREDITS.map((sem: any) => ({ ...sem, gpa: null })));
    setHasTriggeredConfetti(false);
  };

  // Derived state: active semesters
  const activeSemesters = useMemo(() => {
    return calculateUpTo ? semesters.slice(0, calculateUpTo) : [];
  }, [semesters, calculateUpTo]);

  // Derived state: credit indices
  const creditIndices = useMemo(() => {
    return semesters.map(sem => calculateCreditIndex(sem.gpa, sem.credits));
  }, [semesters]);

  // Derived state: CGPA
  const cgpaResult = useMemo(() => {
    return calculateCGPA(activeSemesters);
  }, [activeSemesters]);

  // Derived state: YGPA
  const yearsData: YearData[] = useMemo(() => {
    const years: YearData[] = [];
    for (let i = 0; i < 4; i++) {
      const sem1Idx = i * 2;
      const sem2Idx = i * 2 + 1;
      const sem1 = semesters[sem1Idx];
      const sem2 = semesters[sem2Idx];

      const sem1Active = calculateUpTo ? sem1Idx < calculateUpTo : false;
      const sem2Active = calculateUpTo ? sem2Idx < calculateUpTo : false;

      const isActive = sem1Active || sem2Active;
      const isComplete = sem1Active && sem2Active && sem1.gpa !== null && sem2.gpa !== null;
      
      const ygpa = isComplete ? calculateYGPA(sem1, sem2) : null;
      
      let partialYgpa = null;
      if (isActive && !isComplete && sem1Active && sem1.gpa !== null) {
        partialYgpa = Number((calculateCreditIndex(sem1.gpa, sem1.credits)/sem1.credits).toFixed(2));
      } else if (isActive && !isComplete && sem2Active && sem2.gpa !== null) {
        // Technically cannot happen sequentially but logically valid
        partialYgpa = Number((calculateCreditIndex(sem2.gpa, sem2.credits)/sem2.credits).toFixed(2));
      }

      years.push({
        year: i + 1,
        sem1,
        sem2,
        isComplete,
        isActive,
        ygpa: isComplete ? ygpa : partialYgpa
      });
    }
    return years;
  }, [semesters, calculateUpTo]);

  // Confetti trigger logic
  useEffect(() => {
    if (cgpaResult.cgpa !== null && cgpaResult.cgpa >= 9.0 && !hasTriggeredConfetti) {
      setHasTriggeredConfetti(true);
    } else if (cgpaResult.cgpa !== null && cgpaResult.cgpa < 9.0) {
      setHasTriggeredConfetti(false); // reset if dips below
    }
  }, [cgpaResult.cgpa, hasTriggeredConfetti]);

  return (
    <main className="min-h-screen relative overflow-x-hidden selection:bg-brand-purple/30">
      <BackgroundShapes />
      <ConfettiEffect trigger={hasTriggeredConfetti && (cgpaResult.cgpa || 0) >= 9.0} />

      <HeroSection />

      <ControlBar 
        calculateUpTo={calculateUpTo}
        setCalculateUpTo={setCalculateUpTo}
        onReset={handleReset}
      />

      <div className="max-w-5xl mx-auto px-4 pb-20 w-full relative z-10 print:max-w-none print:px-0">
        
        {/* Print Header Layer */}
        <div className="hidden print-show print-header">
           <h1 className="text-3xl font-bold font-display">MAKAUT B.Tech CSE/IT — CGPA Report</h1>
           <p className="mt-2 text-ink-muted">
             Generated on {isMounted ? new Date().toLocaleDateString() : ''}
           </p>
        </div>

        <SemesterTable 
          semesters={semesters}
          calculateUpTo={calculateUpTo}
          onGpaChange={handleGpaChange}
          creditIndices={creditIndices}
        />

        <ResultsPanel result={cgpaResult} />

        <YGPASection years={yearsData} />

        <GradeReferenceAccordion />

        <DownloadButton />
        
        {/* Print Footer Layer */}
        <div className="hidden print-show print-footer">
          Generated by MAKAUT CGPA Calculator • Unofficial Tool
        </div>

      </div>
    </main>
  );
}
