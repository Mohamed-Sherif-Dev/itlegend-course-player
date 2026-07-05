import { CurriculumItem, CurriculumSection } from "@/lib/types";
import { CurriculumItemRow } from "./CurriculumItemRow";

interface CurriculumSectionBlockProps {
  section: CurriculumSection;
  onSelectItem: (item: CurriculumItem) => void;
}

export function CurriculumSectionBlock({ section, onSelectItem }: CurriculumSectionBlockProps) {
  return (
    <div className="border-b border-slate-100 py-4 last:border-b-0">
      <h3 className="font-semibold text-slate-900">{section.title}</h3>
      <p className="mt-1 text-xs leading-relaxed text-slate-500">{section.description}</p>
      <ul className="mt-2">
        {section.items.map((item) => (
          <CurriculumItemRow key={item.id} item={item} onSelect={onSelectItem} />
        ))}
      </ul>
    </div>
  );
}
