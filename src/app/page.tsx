"use client";

import { useState } from "react";
import {
  getMotivationalWordForLevel,
  mentor,
  mockCourse,
} from "@/lib/mockData";
import type { CurriculumItem } from "@/lib/types";
import { VideoPlayer } from "@/components/CoursePlayer/VideoPlayer";
import { CourseHeader } from "@/components/CourseInfo/CourseHeader";
import { QuickNav } from "@/components/CourseInfo/QuickNav";
import { CourseMaterials } from "@/components/CourseInfo/CourseMaterials";
import { CurriculumSidebar } from "@/components/Curriculum/CurriculumSidebar";
import { LeaderboardList } from "@/components/Curriculum/LeaderboardList";
import { WordGuessGame } from "@/components/Curriculum/WordGuessGame";
import { CommentsSection } from "@/components/Comments/CommentsSection";
import { AskQuestionForm } from "@/components/Comments/AskQuestionForm";
import { Modal } from "@/components/ui/Modal";

type ActiveModal =
  | { kind: "lesson" | "quiz"; item: CurriculumItem }
  | { kind: "leaderboard" }
  | { kind: "ask" }
  | null;

export default function CoursePlayerPage() {
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [isWide, setIsWide] = useState(false);

  const [questionDraft, setQuestionDraft] = useState("");

  const handleSelectItem = (item: CurriculumItem) => {
    setActiveModal({ kind: item.type === "quiz" ? "quiz" : "lesson", item });
  };
  const handleSubmitQuestion = () => {
    setQuestionDraft("");
    setActiveModal(null);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-6 md:py-10">
      <CourseHeader
        breadcrumb={mockCourse.breadcrumb}
        title={mockCourse.title}
      />

      <div
        className={[
          "grid grid-cols-1 gap-8",
          isWide ? "" : "md:grid-cols-[1fr_360px]",
        ].join(" ")}
      >
        <div>
          <VideoPlayer
            videoUrl={mockCourse.videoUrl}
            posterUrl={mockCourse.videoPosterUrl}
            title={mockCourse.title}
            isWide={isWide}
            onToggleWide={() => setIsWide((prev) => !prev)}
          />
          <QuickNav
            onAskQuestion={() => setActiveModal({ kind: "ask" })}
            onOpenLeaderboard={() => setActiveModal({ kind: "leaderboard" })}
          />
          <CourseMaterials material={mockCourse.material} />
          <CommentsSection initialComments={mockCourse.comments} />
        </div>

        <div>
          <CurriculumSidebar
            sections={mockCourse.curriculum}
            progressPercent={mockCourse.progressPercent}
            onSelectItem={handleSelectItem}
          />
        </div>
      </div>

      <Modal
        isOpen={activeModal?.kind === "lesson"}
        onClose={() => setActiveModal(null)}
        title={activeModal?.kind === "lesson" ? activeModal.item.title : ""}
      >
        {activeModal?.kind === "lesson" && (
          <div className="text-sm text-slate-600">
            {activeModal.item.locked ? (
              <p>
                This lesson is locked. Complete the previous items to unlock it.
              </p>
            ) : (
              <p>
                Lesson content / PDF preview for &ldquo;{activeModal.item.title}
                &rdquo; goes here.
              </p>
            )}
          </div>
        )}
      </Modal>

      <Modal
        isOpen={activeModal?.kind === "quiz"}
        onClose={() => setActiveModal(null)}
        title={activeModal?.kind === "quiz" ? activeModal.item.title : ""}
      >
        {activeModal?.kind === "quiz" && (
          <div className="text-sm text-slate-600">
            <p>
              {activeModal.item.questionsCount} question(s) ·{" "}
              {activeModal.item.durationMinutes} minutes
            </p>
            <p className="mt-2">
              Exam UI goes here. Progress is preserved if you close this window.
            </p>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={activeModal?.kind === "leaderboard"}
        onClose={() => setActiveModal(null)}
        title="Leaderboard"
      >
        <LeaderboardList entries={mockCourse.leaderboard} />
        <WordGuessGame
          mentorName={mentor.name}
          mentorAvatarUrl={mentor.avatarUrl}
          target={getMotivationalWordForLevel(mockCourse.progressPercent)}
        />
      </Modal>

      <Modal
        isOpen={activeModal?.kind === "ask"}
        onClose={() => setActiveModal(null)}
        title="Ask a question"
      >
        <AskQuestionForm
          draft={questionDraft}
          onDraftChange={setQuestionDraft}
          onSubmit={handleSubmitQuestion}
        />
      </Modal>
    </main>
  );
}
