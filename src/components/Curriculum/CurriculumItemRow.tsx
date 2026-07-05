import { FileText, Lock } from "lucide-react";
import { CurriculumItem } from "@/lib/types";

interface CurriculumItemRowProps {
  item: CurriculumItem;
  onSelect: (item: CurriculumItem) => void;
}

export function CurriculumItemRow({ item, onSelect }: CurriculumItemRowProps) {
  return (
    <li>
      <button
        type="button"
        onClick={() => onSelect(item)}
        aria-disabled={item.locked}
        className="flex w-full items-center justify-between gap-2 rounded-lg px-2 py-2 text-left text-sm hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
      >
        <span className="flex min-w-0 items-center gap-2">
          <FileText size={16} className="shrink-0 text-slate-400" aria-hidden="true" />
          <span className="truncate text-slate-700">{item.title}</span>
        </span>

        <span className="flex shrink-0 items-center gap-2">
          {item.type === "quiz" && (
            <>
              <span className="rounded bg-emerald-50 px-1.5 py-0.5 text-[11px] font-medium text-emerald-600">
                {item.questionsCount} QUESTION{item.questionsCount === 1 ? "" : "S"}
              </span>
              <span className="rounded bg-rose-50 px-1.5 py-0.5 text-[11px] font-medium text-rose-500">
                {item.durationMinutes} MINUTES
              </span>
            </>
          )}
          {item.locked && (
            <Lock size={14} className="text-slate-400" aria-label="Locked" />
          )}
        </span>
      </button>
    </li>
  );
}
