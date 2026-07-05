"use client";

import { useState } from "react";
import {ArrowRight} from "lucide-react";

interface CommentFormProps {
  onSubmit: (content: string) => void;
}

export function CommentForm({ onSubmit }: CommentFormProps) {
  const [value, setValue] = useState("");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) return;
    onSubmit(trimmed);
    setValue("");
  };

  return (
    <form onSubmit={handleSubmit} className="mt-2">
      <label htmlFor="comment-input" className="sr-only">
        Write a comment
      </label>
      <textarea
        id="comment-input"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Write a comment"
        rows={3}
        className="w-full resize-none rounded-lg border border-slate-200 p-3 text-sm text-slate-700 placeholder:text-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
      />
      <button
        type="submit"
        disabled={!value.trim()}
        className="mt-3 inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        Submit Review <ArrowRight size={16} aria-hidden="true" />
      </button>
    </form>
  );
}
