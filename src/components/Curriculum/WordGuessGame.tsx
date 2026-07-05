"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { MotivationalWord } from "@/lib/types";

interface WordGuessGameProps {
  mentorName: string;
  mentorAvatarUrl: string;
  target: MotivationalWord;
}

export function WordGuessGame({
  mentorName,
  mentorAvatarUrl,
  target,
}: WordGuessGameProps) {
  const letters = target.word.split("");
  const [guesses, setGuesses] = useState<string[]>(() => letters.map(() => ""));
  const [isSolved, setIsSolved] = useState(false);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const handleChange = (index: number, rawValue: string) => {
    const value = rawValue.slice(-1).toUpperCase();
    setGuesses((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });

    if (value && index < letters.length - 1) {
      let nextIndex = index + 1;
      while (letters[nextIndex] === " " && nextIndex < letters.length - 1)
        nextIndex += 1;
      inputRefs.current[nextIndex]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Backspace" && !guesses[index] && index > 0) {
      let prevIndex = index - 1;
      while (letters[prevIndex] === " " && prevIndex > 0) prevIndex -= 1;
      inputRefs.current[prevIndex]?.focus();
    }
  };

  const handleCheck = () => {
    const attempt = guesses
      .map((guess, index) => (letters[index] === " " ? " " : guess))
      .join("");
    setIsSolved(attempt === target.word);
  };

  const isComplete = guesses.every(
    (guess, index) => letters[index] === " " || guess.length === 1,
  );

  return (
    <div className="mt-5 rounded-xl bg-slate-50 p-4">
      <div className="flex items-start gap-3">
        <Image
          src={mentorAvatarUrl}
          alt=""
          width={40}
          height={40}
          className="h-10 w-10 shrink-0 rounded-full object-cover"
        />
        <div className="rounded-2xl rounded-tl-none bg-white px-3 py-2 text-sm text-slate-700 shadow-sm">
          {isSolved ? (
            <span>
              {target.mentorMessage} {target.mentorEmoji}
            </span>
          ) : (
            <span>
              Guess the word {mentorName} left you today {target.mentorEmoji}
            </span>
          )}
        </div>
      </div>

      <div
        className="mt-4 flex flex-wrap justify-center gap-1.5"
        role="group"
        aria-label="Word guess tiles"
      >
        {letters.map((letter, index) =>
          letter === " " ? (
            <span key={index} className="w-3" aria-hidden="true" />
          ) : (
            <input
              key={index}
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              value={isSolved ? letter : guesses[index]}
              onChange={(event) => handleChange(index, event.target.value)}
              onKeyDown={(event) => handleKeyDown(index, event)}
              disabled={isSolved}
              maxLength={1}
              aria-label={`Letter ${index + 1}`}
              className="h-10 w-8 rounded-md border border-slate-300 text-center text-base font-semibold uppercase text-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 disabled:border-emerald-400 disabled:bg-emerald-50 disabled:text-emerald-700"
            />
          ),
        )}
      </div>

      <div className="mt-3 flex items-center justify-center gap-3">
        {!isSolved && (
          <button
            type="button"
            onClick={handleCheck}
            disabled={!isComplete}
            className="rounded-lg bg-emerald-500 px-4 py-1.5 text-sm font-medium text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            Check
          </button>
        )}
        {isComplete && !isSolved && (
          <span role="status" className="text-xs text-rose-500">
            Not quite — try again.
          </span>
        )}
      </div>
    </div>
  );
}
