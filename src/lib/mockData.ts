import type { Course, MotivationalWord } from "./types";

export const mentor = {
  name: "Shaheen",
  avatarUrl: "https://i.pravatar.cc/80?img=60",
};


export const motivationalWords: MotivationalWord[] = [
  { minLevel: 0, word: "KEEP GOING", mentorMessage: "You're just getting started, don't stop now!", mentorEmoji: "🌱" },
  { minLevel: 40, word: "STAY FOCUSED", mentorMessage: "Solid progress — lock in and keep the momentum.", mentorEmoji: "💪" },
  { minLevel: 70, word: "ALMOST THERE", mentorMessage: "You're close. Push a little harder, finish strong!", mentorEmoji: "🔥" },
];

export function getMotivationalWordForLevel(progressPercent: number): MotivationalWord {
  const eligible = motivationalWords.filter((entry) => progressPercent >= entry.minLevel);
  return eligible[eligible.length - 1] ?? motivationalWords[0];
}

export const mockCourse: Course = {
  id: "seo-home-business",
  title: "Starting SEO as your Home Based Business",
  breadcrumb: ["Home", "Courses", "Course Details"],
  videoUrl: "/videos/sample.mp4",
  videoPosterUrl: "/images/course-thumb.jpg",
  material: {
    duration: "3 weeks",
    lessons: 8,
    enrolled: 65,
    language: "English",
  },
  progressPercent: 63,
  curriculum: [
    {
      id: "week-1-4",
      title: "Week 1-4",
      description:
        "Advanced story telling techniques for writers: Personas, Characters & Plots",
      items: [
        { id: "intro", title: "Introduction", locked: false, type: "lesson" },
        { id: "overview", title: "Course Overview", locked: false, type: "lesson" },
        {
          id: "overview-quiz",
          title: "Course Overview",
          locked: false,
          type: "quiz",
          questionsCount: 0,
          durationMinutes: 10,
        },
        {
          id: "exercise-files",
          title: "Course Exercise / Reference Files",
          locked: true,
          type: "lesson",
        },
        {
          id: "editor-setup",
          title: "Code Editor Installation (Optional if you have one)",
          locked: true,
          type: "lesson",
        },
        { id: "php-embed", title: "Embedding PHP in HTML", locked: true, type: "lesson" },
      ],
    },
    {
      id: "week-5-8",
      title: "Week 5-8",
      description:
        "Advanced story telling techniques for writers: Personas, Characters & Plots",
      items: [
        { id: "defining-functions", title: "Defining Functions", locked: true, type: "lesson" },
        { id: "function-params", title: "Function Parameters", locked: true, type: "lesson" },
        {
          id: "return-values",
          title: "Return Values From Functions",
          locked: true,
          type: "quiz",
          questionsCount: 2,
          durationMinutes: 15,
        },
        { id: "global-scope", title: "Global Variable and Scope", locked: true, type: "lesson" },
        {
          id: "new-constant",
          title: "Newer Way of creating a Constant",
          locked: true,
          type: "lesson",
        },
        { id: "constants", title: "Constants", locked: true, type: "lesson" },
      ],
    },
  ],
  comments: [
    {
      id: "c1",
      authorName: "Student Name Goes Here",
      authorAvatarUrl: "https://i.pravatar.cc/80?img=12",
      date: "Oct 10, 2021",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      id: "c2",
      authorName: "Student Name Goes Here",
      authorAvatarUrl: "https://i.pravatar.cc/80?img=32",
      date: "Oct 15, 2021",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      id: "c3",
      authorName: "Student Name Goes Here",
      authorAvatarUrl: "https://i.pravatar.cc/80?img=51",
      date: "Oct 19, 2021",
      content:
        "Lorem ipsum dolor sit amet, consectetur adipisicing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
  ],
  leaderboard: [
    { id: "l1", rank: 1, name: "Shaheen", avatarUrl: "https://i.pravatar.cc/80?img=5", score: 980, isCurrentUser: true },
    { id: "l2", rank: 2, name: "Mona Kamal", avatarUrl: "https://i.pravatar.cc/80?img=15", score: 860 },
    { id: "l3", rank: 3, name: "Omar Adel", avatarUrl: "https://i.pravatar.cc/80?img=22", score: 790 },
  ],
};
