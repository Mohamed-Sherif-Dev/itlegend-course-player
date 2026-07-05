import { Clock, Globe, PlayCircle, Users } from "lucide-react";
import { CourseMaterial } from "@/lib/types";

interface CourseMaterialsProps {
  material: CourseMaterial;
}

export function CourseMaterials({ material }: CourseMaterialsProps) {
  const rows = [
    { label: "Duration", value: material.duration, Icon: Clock },
    { label: "Lessons", value: material.lessons, Icon: PlayCircle },
    { label: "Enrolled", value: `${material.enrolled} students`, Icon: Users },
    { label: "Language", value: material.language, Icon: Globe },
  ];

  return (
    <section aria-labelledby="course-materials-heading" className="mt-8">
      <h2 id="course-materials-heading" className="mb-3 text-lg font-semibold text-slate-900">
        Course Materials
      </h2>
      <dl className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 p-4 sm:grid-cols-2">
        {rows.map(({ label, value, Icon }) => (
          <div key={label} className="flex items-center gap-3">
            <Icon size={18} className="text-emerald-500" aria-hidden="true" />
            <dt className="text-sm text-slate-500">{label}:</dt>
            <dd className="text-sm font-medium text-slate-800">{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
