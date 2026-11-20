# Interactive 2D Trophy Room Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement a premium, interactive 2D Trophy Room section in the Next.js portfolio showcasing four actual personal achievements with custom SVG trophies, spotlights, nameplates, GSAP animations, and an accessible detail modal.

**Architecture:** A modular React component structure under `src/components/trophy-room/` connected to typed data in `src/data/achievements.ts`. It renders a 2D museum-style trophy cabinet with 4 original layered SVG illustrations, individual spotlights, and engraved nameplates, transitioning into an accessible modal on click, integrated between "My Projects" and "My Theatre of Dreams".

**Tech Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, GSAP (`@gsap/react`, `ScrollTrigger`), Lucide React.

**Spec:** Provided in prompt (`# TASK: Implement an Interactive 2D Trophy Room in My Existing Next.js Portfolio`).

## Global Constraints

- Never use Three.js, React Three Fiber, 3D canvases, or horizontal scroll.
- Display exactly the four real achievements with zero mock/invented data (TOEIC 815, Academic Scholarship 2024–2025, Outstanding Student Scholarship 2025–2026, KMS Back2School 2026).
- Follow existing design system: dark canvas (`#181818`), elevated `#303030`, primary `#da291c`, custom cursor compatibility.
- Fully responsive: 4-column shelf on desktop, 2×2 shelf on tablet/mobile.
- Clean GSAP lifecycle cleanup and reduced motion support.
- Zero hydration errors, clean `pnpm run build` and `pnpm run lint`.

## Review Focus

1. **Custom Cursor Conflict**: The site sets `cursor: none` globally. All interactive trophy pedestals and modal controls must maintain proper hover/click responsiveness and keyboard accessibility (`Enter` and `Space` activation).
2. **Body Scroll Lock**: Opening the achievement modal must prevent background scrolling without causing layout shift or trapping scroll on dismissal.
3. **Responsive Shelf Balance**: Mobile/tablet views must render a cohesive 2×2 exhibition shelf without breaking spotlights or clipping trophy heights.
4. **GSAP Context Cleanup**: ScrollTrigger and timeline animations must be scoped via `useGSAP` or properly killed on unmount.
5. **Exact Data Faithfulness**: TOEIC 815 must show 815 as a score, academic scholarships must not invent unverified faculties, and links must render conditionally only when present.

---

### Task 1: Achievement Data Schema and Initial Data

**Files:**
- Create: `src/data/achievements.ts`

**Interfaces:**
- Produces: `Achievement` type and `achievements` array exported for use in components.

- [ ] **Step 1: Write `src/data/achievements.ts`**
Define the exact `Achievement` type and export the production dataset containing the four items:
```ts
export type Achievement = {
  id: string;
  title: string;
  shortTitle: string;
  category: string;
  year?: string;
  issuer?: string;
  description: string;
  trophyVariant:
    | "silver-crystal"
    | "bronze-laurel"
    | "gold-star"
    | "blue-crystal";
  score?: number;
  image?: string;
  certificateUrl?: string;
  verificationUrl?: string;
};
```
Populate `achievements: Achievement[]` with `toeic-815`, `academic-scholarship-2024-2025`, `outstanding-student-2025-2026`, and `kms-back2school-2026`.

- [ ] **Step 2: Verify TypeScript compilation**
Run `pnpm exec tsc --noEmit` and ensure no type errors.

- [ ] **Step 3: Commit**
```bash
git add src/data/achievements.ts
git commit -m "feat(achievements): define achievement types and production data"
```

---

### Task 2: Four Custom 2D Trophy SVG Illustrations

**Files:**
- Create: `src/components/trophy-room/trophy-illustrations.tsx`

**Interfaces:**
- Consumes: `Achievement["trophyVariant"]` from `src/data/achievements.ts`
- Produces: `TrophyIllustration` React component rendering the corresponding custom SVG.

- [ ] **Step 1: Implement `TrophyIllustration` with 4 distinct SVG designs**
Create 4 original layered vector SVG illustrations:
1. `silver-crystal` (TOEIC 815): Geometric crystal column/prism with subtle blue-white facets, silver pedestal base, and a discreet engraved "815" score badge.
2. `bronze-laurel` (Academic Scholarship 2024–2025): Classical urn silhouette in warm bronze/champagne tones, adorned with decorative laurel leaves and an open book emblem on the plinth.
3. `gold-star` (Outstanding Student Scholarship 2025–2026): The most prestigious trophy, radiant polished gold finish, sculptural tiered pedestal, and a bold abstract 8-pointed star crown with luminous accents.
4. `blue-crystal` (KMS Back2School 2026): Modern technological crystal trophy with vibrant cyan/cobalt geometric layers, beveled edges, and a sleek contemporary brushed aluminum plinth.

Each SVG includes its own unique `<defs>` (gradients, drop shadows, inner glow filters) with unique ID prefixes to prevent DOM gradient collisions.

- [ ] **Step 2: Verify component typing and SVG valid markup**
Run `pnpm exec tsc --noEmit` to verify type exports.

- [ ] **Step 3: Commit**
```bash
git add src/components/trophy-room/trophy-illustrations.tsx
git commit -m "feat(trophy-room): create 4 unique 2D SVG trophy illustrations"
```

---

### Task 3: Interactive Trophy Pedestal & Spotlight Component

**Files:**
- Create: `src/components/trophy-room/trophy-pedestal.tsx`

**Interfaces:**
- Consumes: `Achievement` from `src/data/achievements.ts`, `TrophyIllustration`
- Produces: `TrophyPedestal` component with hover effects, spotlight cone, metallic nameplate, and click handler.

- [ ] **Step 1: Implement `TrophyPedestal`**
Render:
1. Overhead spotlight beam (radial/conical translucent gradient cone from top, brightening on hover/focus).
2. Trophy illustration container with smooth hover lift (`translate-y-[-8px] scale-[1.04]`).
3. Display plinth / pedestal base with 2D perspective and ambient contact shadow.
4. Engraved metallic nameplate (brushed brass/silver look with subtle embossed border, displaying `shortTitle` and `year`).
5. Accessibility attributes: `role="button"`, `tabIndex={0}`, `aria-haspopup="dialog"`, keyboard `onKeyDown` supporting `Enter` and `Space`.

- [ ] **Step 2: Verify typing & lint**
Run `pnpm exec tsc --noEmit`.

- [ ] **Step 3: Commit**
```bash
git add src/components/trophy-room/trophy-pedestal.tsx
git commit -m "feat(trophy-room): implement interactive trophy pedestal with spotlight and nameplate"
```

---

### Task 4: Accessible Achievement Detail Modal

**Files:**
- Create: `src/components/trophy-room/achievement-modal.tsx`

**Interfaces:**
- Consumes: `Achievement | null` (selected achievement) and `onClose: () => void`.
- Produces: `AchievementModal` accessible overlay component.

- [ ] **Step 1: Implement `AchievementModal`**
Features:
1. Backdrop: `fixed inset-0 z-[150] bg-black/80 backdrop-blur-md` with fade transition.
2. Modal Dialog: Centered museum-style display card with metallic border accents, subtle spotlight gradient, close button (`X` icon from `lucide-react`).
3. Content:
   - Enlarged `TrophyIllustration`.
   - Title, Category badge, Year/Academic Year, Issuer (if present).
   - TOEIC Score highlight pill (`Score: 815 / 990`) when `score` exists.
   - Vietnamese description text.
   - Verification/Certificate button rendered conditionally only if `certificateUrl` or `verificationUrl` is provided.
4. Interaction & Accessibility:
   - `aria-modal="true"`, `role="dialog"`, `aria-labelledby="modal-title"`.
   - ESC key listener to close modal.
   - Backdrop click to close modal.
   - Locks `document.body.style.overflow = "hidden"` while open and restores on unmount/close.

- [ ] **Step 2: Verify typing & lint**
Run `pnpm exec tsc --noEmit`.

- [ ] **Step 3: Commit**
```bash
git add src/components/trophy-room/achievement-modal.tsx
git commit -m "feat(trophy-room): create accessible achievement detail modal"
```

---

### Task 5: 2D Exhibition Room, Shelf Assembly, and GSAP Entrance Animation

**Files:**
- Create: `src/components/trophy-room/trophy-room.tsx`

**Interfaces:**
- Consumes: `achievements` from `src/data/achievements.ts`, `TrophyPedestal`, `AchievementModal`, `SectionTitle`
- Produces: `TrophyRoom` default exported React component for the page.

- [ ] **Step 1: Implement `TrophyRoom`**
Markup & Design:
1. Section wrapper: `<section id="trophy-room" className="relative overflow-hidden bg-[#181818] py-24 sm:py-32">`.
2. Header: `<SectionTitle title="My Trophy Room" center />` with subtitle paragraph: *"A collection of milestones that reflect my journey of learning, growing, and striving for excellence."*
3. 2D Exhibition Cabinet:
   - Outer museum display frame with polished dark mahogany/charcoal borders and subtle bronze studs/accents.
   - Recessed inner showcase with atmospheric gradient (`radial-gradient` simulating ambient gallery lighting).
   - Overhead gallery track with 4 spotlight origins.
   - Display shelf platform with wood grain / brushed metal trim, shelf shadow, and floor reflections.
   - Responsive grid: 4 columns on desktop (`lg:grid-cols-4`), 2×2 shelf layout on mobile/tablet (`grid-cols-2`).
4. GSAP ScrollTrigger Animation:
   - Scoped with `useGSAP`.
   - Entrance stagger: Cabinet fades and scales in slightly, spotlights power up from 0 to ambient brightness, trophies float down onto pedestals, nameplates fade in.
   - Cleans up ScrollTriggers on unmount.

- [ ] **Step 2: Verify build and typing**
Run `pnpm exec tsc --noEmit`.

- [ ] **Step 3: Commit**
```bash
git add src/components/trophy-room/trophy-room.tsx
git commit -m "feat(trophy-room): assemble 2D exhibition room with GSAP animations"
```

---

### Task 6: Portfolio Integration & Navigation Update

**Files:**
- Modify: `src/components/navbar.tsx`
- Modify: `src/app/(home)/page.tsx`

**Interfaces:**
- Updates section order: Projects -> Trophy Room -> Theatre of Dreams.
- Updates Navbar links and numbering.

- [ ] **Step 1: Update `src/components/navbar.tsx`**
Add `"My Trophy Room"` with url `"#trophy-room"` after `"My Projects"`:
```ts
  {
    name: "My Projects",
    url: "#selected-projects"
  },
  {
    name: "My Trophy Room",
    url: "#trophy-room"
  },
  {
    name: "My Theatre of Dreams",
    url: "#theatre-of-dreams"
  },
```
The menu numbering automatically updates to 01..07.

- [ ] **Step 2: Update `src/app/(home)/page.tsx`**
Import `TrophyRoom` from `@/src/components/trophy-room/trophy-room` and insert between `<Flipbook />` and `<TheatreOfDreams />`.

- [ ] **Step 3: Run Full Verification Suite**
Run:
1. `pnpm run lint` -> zero errors.
2. `pnpm run build` -> compiles Next.js static pages with zero errors.

- [ ] **Step 4: Commit**
```bash
git add src/components/navbar.tsx src/app/(home)/page.tsx
git commit -m "feat: integrate My Trophy Room into page and navigation"
```
