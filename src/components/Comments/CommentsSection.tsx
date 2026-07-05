"use client";

import { useState } from "react";
import { Comment } from "@/lib/types";
import { CommentItem } from "./CommentItem";
import { CommentForm } from "./CommentForm";

interface CommentsSectionProps {
  initialComments: Comment[];
}

export function CommentsSection({ initialComments }: CommentsSectionProps) {
  const [comments, setComments] = useState(initialComments);

  const handleAddComment = (content: string) => {
    const newComment: Comment = {
      id: `local-${Date.now()}`,
      authorName: "You",
      authorAvatarUrl: "https://i.pravatar.cc/80?img=68",
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      content,
    };
    setComments((prev) => [...prev, newComment]);
  };

  return (
    <section id="comments" aria-labelledby="comments-heading" className="mt-8 scroll-mt-4">
      <h2 id="comments-heading" className="mb-1 text-lg font-semibold text-slate-900">
        Comments
      </h2>
      <ul className="divide-y divide-slate-100">
        {comments.map((comment) => (
          <CommentItem key={comment.id} comment={comment} />
        ))}
      </ul>
      <CommentForm onSubmit={handleAddComment} />
    </section>
  );
}
