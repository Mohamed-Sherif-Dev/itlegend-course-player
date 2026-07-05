export interface CourseMaterial {
  duration: string;
  lessons: number;
  enrolled: number;
  language: string;
}

export type CurriculumItemType = "lesson" | "quiz";

export interface CurriculumItem {
  id: string;
  title: string;
  locked: boolean;
  type: CurriculumItemType;
  questionsCount?: number;
  durationMinutes?: number;
}

export interface CurriculumSection {
  id: string;
  title: string;
  description: string;
  items: CurriculumItem[];
}

export interface Comment {
  id: string;
  authorName: string;
  authorAvatarUrl: string;
  date: string;
  content: string;
}

export interface LeaderboardEntry {
  id: string;
  rank: number;
  name: string;
  avatarUrl: string;
  score: number;
  isCurrentUser?: boolean;
}

export interface MotivationalWord {
  minLevel: number;
  word: string;
  mentorMessage: string;
  mentorEmoji: string;
}

export interface Course {
  id: string;
  title: string;
  breadcrumb: string[];
  videoUrl: string;
  videoPosterUrl: string;
  material: CourseMaterial;
  progressPercent: number;
  curriculum: CurriculumSection[];
  comments: Comment[];
  leaderboard: LeaderboardEntry[];
}
