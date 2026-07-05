
import {ArrowRight} from "lucide-react";


interface AskQuestionFormProps {
  draft: string;
  onDraftChange: (value: string) => void;
  onSubmit: () => void;
}


export function AskQuestionForm({
  draft,
  onDraftChange,
  onSubmit,
}: AskQuestionFormProps) {
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!draft.trim()) return;
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="ask-question-input" className="sr-only">
        Ask a question
      </label>
      <textarea
        id="ask-question-input"
        value={draft}
        onChange={(event) => onDraftChange(event.target.value)}
        placeholder="Type your question here..."
        rows={4}
        autoFocus
        className="w-full resize-none rounded-lg border border-slate-200 p-3 text-sm text-slate-700 placeholder:text-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
      />
      <p className="mt-1 text-xs text-slate-400">
        Your draft is kept if you close this without sending.
      </p>
      <button
        type="submit"
        disabled={!draft.trim()}
        className="mt-3 inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
      >
        <ArrowRight className="h-4 w-4" />
        Send question →
      </button>
    </form>
  );
}
