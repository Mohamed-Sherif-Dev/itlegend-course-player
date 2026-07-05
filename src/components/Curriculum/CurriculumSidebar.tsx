"use client";

import { useEffect, useRef, useState } from "react";
import type { CurriculumItem, CurriculumSection } from "@/lib/types";
import { ProgressCircle } from "./ProgressCircle";
import { CurriculumSectionBlock } from "./CurriculumSectionBlock";

interface CurriculumSidebarProps {
  sections: CurriculumSection[];
  progressPercent: number;
  onSelectItem: (item: CurriculumItem) => void;
}

export function CurriculumSidebar({ sections, progressPercent, onSelectItem }: CurriculumSidebarProps) {
  const rootRef = useRef<HTMLElement | null>(null);
  const [hasEnteredView, setHasEnteredView] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      id="curriculum"
      ref={rootRef}
      aria-labelledby="curriculum-heading"
      className="scroll-mt-4 rounded-xl border border-slate-200 p-4"
    >
      <div className="mb-3 flex items-center justify-between">
        <h2 id="curriculum-heading" className="text-lg font-semibold text-slate-900">
          Topics for This Course
        </h2>
        <ProgressCircle percent={hasEnteredView ? progressPercent : 0} />
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-emerald-500 transition-[width] duration-700 ease-out"
          style={{ width: `${hasEnteredView ? progressPercent : 0}%` }}
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Course progress"
        />
      </div>

      <div className="mt-2">
        {sections.map((section) => (
          <CurriculumSectionBlock key={section.id} section={section} onSelectItem={onSelectItem} />
        ))}
      </div>
    </aside>
  );
}
