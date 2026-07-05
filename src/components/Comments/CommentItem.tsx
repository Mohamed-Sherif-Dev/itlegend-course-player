import Image from "next/image";
import { Comment } from "@/lib/types";

interface CommentItemProps {
  comment: Comment;
}

export function CommentItem({ comment }: CommentItemProps) {
  return (
    <li className="flex gap-3 py-4">
      <Image
        src={comment.authorAvatarUrl}
        alt=""
        width={40}
        height={40}
        className="h-10 w-10 shrink-0 rounded-full object-cover"
      />
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="text-sm font-semibold text-slate-900">{comment.authorName}</span>
          <span className="text-xs text-slate-400">{comment.date}</span>
        </div>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">{comment.content}</p>
      </div>
    </li>
  );
}
