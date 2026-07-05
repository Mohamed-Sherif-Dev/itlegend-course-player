
# ITLegend Course Player — Take-Home Task

Implementation of the Course Player page from the provided Figma specification, built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- Lucide React
- React Icons

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

## Project Structure

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
│
├── components/
│   ├── Comments/
│   ├── CourseInfo/
│   ├── CoursePlayer/
│   ├── Curriculum/
│   └── ui/
│
├── hooks/
│   └── useVideoPlayer.ts
│
└── lib/
    ├── mockData.ts
    └── types.ts
```

## Features

- Responsive layout matching the provided Figma design.
- Sticky video player on mobile while scrolling.
- Wide Mode that dynamically rearranges the page layout.
- Fullscreen support using the Fullscreen API.
- Automatic fullscreen on landscape orientation.
- Smooth scrolling between Curriculum and Comments sections.
- Ask Question modal with preserved draft state.
- Course Progress animation using Intersection Observer.
- Interactive Curriculum with locked lessons and quiz indicators.
- Leaderboard modal with an interactive mentor mini-game.
- Accessible modal dialogs with keyboard navigation and focus management.

## Accessibility

- Semantic HTML structure.
- ARIA labels for interactive elements.
- Keyboard navigation support.
- Focus management inside dialogs.
- Escape key closes open modals.

## Notes

- A single responsive component structure is used for both desktop and mobile layouts.
- No duplicate component trees are created for different screen sizes.
- Mock data is used to simulate course content and user interactions.
- All UI interactions are implemented without backend integration.

## Scripts

```bash
npm run dev
npm run build
npm run lint
```
