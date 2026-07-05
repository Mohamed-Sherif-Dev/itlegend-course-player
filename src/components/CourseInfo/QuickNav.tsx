import { BookOpen, HelpCircle, MessageSquare, Trophy } from "lucide-react";

interface QuickNavProps {
  onAskQuestion: () => void;
  onOpenLeaderboard: () => void;
}

function scrollToId(id: string) {
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function QuickNav({ onAskQuestion, onOpenLeaderboard }: QuickNavProps) {
  const items = [
    {
      label: "Curriculum",
      Icon: BookOpen,
      onClick: () => scrollToId("curriculum"),
    },
    {
      label: "Comments",
      Icon: MessageSquare,
      onClick: () => scrollToId("comments"),
    },
    {
      label: "Ask a question",
      Icon: HelpCircle,
      onClick: onAskQuestion,
    },
    {
      label: "Leaderboard",
      Icon: Trophy,
      onClick: onOpenLeaderboard,
    },
  ];

  return (
    <ul className="mt-3 flex items-center gap-3">
      {items.map(({ label, Icon, onClick }) => (
        <li key={label}>
          <button
            type="button"
            onClick={onClick}
            aria-label={label}
            title={label}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-emerald-500 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
          >
            <Icon size={16} aria-hidden="true" />
          </button>
        </li>
      ))}
    </ul>
  );
}
