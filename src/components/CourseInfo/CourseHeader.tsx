import {ArrowRight} from "lucide-react";


interface CourseHeaderProps {
  breadcrumb: string[];
  title: string;
}

export function CourseHeader({ breadcrumb, title }: CourseHeaderProps) {
  return (
    <header className="mb-4">
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1 text-sm text-slate-500">
          {breadcrumb.map((crumb, index) => (
            <li key={crumb} className="flex items-center gap-1">
              <span
                className={
                  index === breadcrumb.length - 1 ? "text-slate-700" : ""
                }
              >
                {crumb}
              </span>
              {index < breadcrumb.length - 1 && (
                <span aria-hidden="true">
                  <ArrowRight className="h-4 w-4" />
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <h1 className="mt-1 text-2xl font-bold text-slate-900 md:text-3xl">
        {title}
      </h1>
    </header>
  );
}
