# ITLegend Course Player — Take-Home Task

Implementation of the Course Player page from the provided Figma spec, built with
Next.js (App Router), TypeScript, and Tailwind CSS.

## Stack
- Next.js 16 (App Router, Server + Client Components)
- TypeScript
- Tailwind CSS
- lucide-react (UI icons) + react-icons (brand/social icons)

## Getting started
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Project structure
```
src/
  app/page.tsx                  Composes the full page
  components/
    CoursePlayer/VideoPlayer.tsx   Video with play, fullscreen, wide, sticky-on-scroll
    CourseInfo/                    Header, materials grid, social icons
    Curriculum/                    Sidebar, progress circle, week sections, leaderboard
    Comments/                      Comment list + form (local state)
    ui/Modal.tsx                   Reusable accessible dialog (PDF / Exam / Leaderboard)
  hooks/useVideoPlayer.ts          Player state + sticky scroll behavior
  lib/types.ts, mockData.ts        Domain types and mock content matching the spec
```

## Notes on the spec
- **Responsive**: one shared layout per component, Tailwind breakpoints (`md:`)
  switch between the mobile stacked layout and the desktop two-column layout —
  no separate mobile/desktop component trees.
- **Video player**: sticky-to-top on scroll (mobile only), maximize → fullscreen
  API, and a wide-mode toggle that reflows the whole page (curriculum moves
  below the video instead of beside it) — controlled from the page, not just
  a local aspect-ratio change.
- **Auto Rotate**: rotating a mobile device to landscape while the player is
  on screen enters fullscreen automatically, even without tapping Maximize.
- **Quick nav icons** (under the video): Curriculum and Comments smooth-scroll
  to their sections; Ask a question and Leaderboard open popups — these are
  functional shortcuts, not social links.
- **Ask a question**: same popup pattern as the comment box. The draft is
  lifted to page state, so closing the popup without sending keeps the text
  if it's reopened in the same session.
- **Course Progress**: the ring and bar animate from 0 → actual percent only
  once the curriculum sidebar scrolls into view (IntersectionObserver),
  instead of being pre-filled on load.
- **Curriculum**: locked items show a lock icon; quiz items show the
  questions/minutes badges; clicking an item opens the matching popup
  (lesson/PDF or quiz/exam) without navigating away or losing progress.
- **Leaderboard popup**: alongside the ranked list, includes a mentor
  (Shaheen) word-guess mini-game — the target word/message is picked by the
  student's current progress tier (`getMotivationalWordForLevel`), rendered
  as letter tiles the student fills in; on a correct guess the mentor
  responds with an encouraging message.
- **Accessibility**: semantic headings, `aria-label` where relevant, focus is
  moved into modals on open, `Escape` closes them, and all interactive
  elements have visible focus rings.

## What's mocked
Video source, avatars, and course content are placeholder data in
`src/lib/mockData.ts` — swap in real API data by replacing that file with a
fetch call.
