import Image from "next/image";
import { LeaderboardEntry } from "@/lib/types";

interface LeaderboardListProps {
  entries: LeaderboardEntry[];
}

export function LeaderboardList({ entries }: LeaderboardListProps) {
  return (
    <ol className="space-y-2">
      {entries.map((entry) => (
        <li
          key={entry.id}
          className={[
            "flex items-center gap-3 rounded-lg p-2",
            entry.isCurrentUser ? "bg-emerald-50" : "",
          ].join(" ")}
        >
          <span className="w-5 text-center text-sm font-semibold text-slate-500">{entry.rank}</span>
          <Image src={entry.avatarUrl} alt="" width={32} height={32} className="h-8 w-8 rounded-full object-cover" />
          <span className="flex-1 text-sm font-medium text-slate-800">{entry.name}</span>
          <span className="text-sm font-semibold text-emerald-600">{entry.score} pts</span>
        </li>
      ))}
    </ol>
  );
}
