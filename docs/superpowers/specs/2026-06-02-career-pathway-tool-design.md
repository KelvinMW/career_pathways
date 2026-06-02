# Career Pathway Tool — Design Spec
**Date:** 2026-06-02
**Project:** IT Department Open Day — Career Guidance Kiosk
**School:** Independent School Ltd
**Author:** Kelvin Maina Wangari

---

## 1. Purpose

Interactive kiosk tool for S3 Options Evening 2025. S3 students (age ~13–14, choosing S4/S5 subjects) type a career they are interested in, and the system shows:

- Which IT subject to choose — ICT 0417 or CS 0478 (or both)
- Why that subject helps in their chosen career
- Specific skills from the curriculum that apply
- Full progression pathway: S4/S5 → A Level CS 9618 → University
- Other Cambridge IGCSE subjects that strengthen the career path

The tool is **IT-department-centric**: every career routes through ICT or CS as the anchor subject, then broadens to complementary subjects.

---

## 2. Tech Stack

| Concern | Choice | Reason |
|---|---|---|
| Framework | React 18 + TypeScript | Component structure, type-safe career data |
| Build tool | Vite | Fast dev server (`npm run dev`), zero config |
| Styling | Tailwind CSS v3 | Utility-first, no separate CSS files needed |
| Search | Fuse.js | Fuzzy matching with alias support |
| Icons | Lucide React | No emojis — consistent SVG icon set |
| Runtime | Local dev server (`npm run dev`) | No internet dependency at open day |

No backend. All data static in `src/data/careers.ts`.

---

## 3. Data Model

```typescript
export type SubjectRecommendation = "CS" | "ICT" | "Both";

export interface Career {
  id: string;
  title: string;
  aliases: string[];               // alternate search terms ("doctor" | "physician" | "GP")
  category: string;                // "Technology" | "Healthcare" | "Business" | "Law" | "Creative" | "Engineering"
  recommendation: SubjectRecommendation;
  recommendationReason: string;    // 2–3 sentences explaining why this subject fits
  skillsApplied: string[];         // specific skills from 0478/0417 syllabi that apply
  pathway: {
    igcse: string;                 // "CS 0478" | "ICT 0417" | "CS 0478 or ICT 0417"
    aLevel: string;                // "Computer Science – Cambridge 9618"
    universityCourses: string[];   // 3–5 relevant degree options
    otherSubjects: string[];       // generic Cambridge IGCSE complements (e.g. "Mathematics", "Biology")
  };
  description: string;             // 1–2 sentence career description for students
}
```

### Career List (~28 careers)

**Technology (10)**
- Software Engineer → CS
- AI / Machine Learning Engineer → CS
- Data Scientist → CS
- Cybersecurity Analyst → CS
- Game Developer → CS
- Web Designer → ICT
- Network Engineer → CS
- UX Designer → ICT
- IT Support Technician → ICT
- Digital Marketer → ICT

**Healthcare (5)**
- Doctor / Physician → Both
- Medical Data Analyst → CS
- Healthcare IT Manager → ICT
- Pharmacist → Both
- Nurse → ICT

**Business & Finance (5)**
- Accountant → ICT
- Financial Analyst → Both
- FinTech Developer → CS
- Business Analyst → ICT
- Entrepreneur → Both

**Law & Government (3)**
- Lawyer → ICT
- Cybercrime Investigator → CS
- Policy Analyst → ICT

**Creative & Media (3)**
- Graphic Designer → ICT
- Journalist / Content Creator → ICT
- Architect → Both

**Engineering (3)**
- Mechanical Engineer → CS
- Civil Engineer → Both
- Electrical / Electronics Engineer → CS

Aliases ensure common alternate spellings and related terms map to the correct career (e.g. "programmer" → Software Engineer, "hacker" → Cybersecurity Analyst, "nurse" → Nurse).

---

## 4. Application Architecture

### State

```
App.tsx
  selectedCareer: Career | null
       │
       ├─ null → <SearchView>  (search bar + dropdown)
       └─ set  → <CareerView>  (full pathway card + back button)
```

Single state variable. No routing library needed. Back button sets `selectedCareer` to `null`.

### Component Tree

```
App
├── Header                    ← school name, "IT Department – Career Pathways"
├── SearchView (when selectedCareer === null)
│   ├── SearchBar             ← controlled input, runs Fuse.js on change
│   └── SearchDropdown        ← up to 6 results; "no results" state if query ≥ 3 chars & empty
└── CareerView (when selectedCareer !== null)
    ├── BackButton            ← ArrowLeft icon, sets selectedCareer to null
    ├── CareerHeader          ← title + category badge
    ├── CareerDescription     ← 1–2 sentence description
    ├── SubjectRecommendation ← CS/ICT/Both pill + recommendationReason
    ├── SkillsList            ← bullet list of skillsApplied
    ├── PathwayTimeline       ← S4–S5 → A Level → University visual strip
    └── OtherSubjects         ← otherSubjects as chips
```

### Fuzzy Search (Fuse.js config)

```typescript
new Fuse(careers, {
  keys: [
    { name: 'title',    weight: 0.5 },
    { name: 'aliases',  weight: 0.4 },
    { name: 'category', weight: 0.1 },
  ],
  threshold: 0.35,
  minMatchCharLength: 2,
  ignoreLocation: true,
})
```

Search triggers on input change. Dropdown closes on outside click or Escape key.

---

## 5. Visual Design

### Color System

| Token | Tailwind class | Usage |
|---|---|---|
| Brand | `indigo-600` | Header background, focus rings, primary accents |
| CS badge | `bg-indigo-700 text-white` | CS recommendation pill |
| ICT badge | `bg-teal-600 text-white` | ICT recommendation pill |
| Both badge | `bg-violet-600 text-white` | "Either works" recommendation pill |
| Page background | `bg-slate-50` | Main surface |
| Card | `bg-white shadow-lg` | Career card, dropdown |
| Body text | `text-slate-900` / `text-slate-600` | Headings / supporting text |
| Category chip | `bg-slate-100 text-slate-700` | Career category tags |

No emojis anywhere. Lucide React icons used throughout (Search, ArrowLeft, ChevronRight, GraduationCap, Briefcase, BookOpen).

### Typography

- Font: Inter (Google Fonts import in `index.html`)
- Search prompt heading: `text-3xl font-bold`
- Card career title: `text-2xl font-bold`
- Body: `text-base leading-relaxed`
- Optimised for kiosk reading distance (~50–70cm from screen)

### Transitions

- Search bar: CSS `transition-all duration-300` — slides up when career selected
- Career card: `opacity-0 → opacity-100` + `translateY(8px) → translateY(0)` on mount
- No animation library — pure CSS transitions

---

## 6. UI States

| State | What renders |
|---|---|
| Initial | Search bar centered, placeholder text visible, no dropdown |
| Typing (< 2 chars) | No dropdown shown |
| Typing (≥ 2 chars, results found) | Dropdown with up to 6 career rows |
| Typing (≥ 3 chars, no results) | Dropdown with "No career found for '…' — try 'doctor', 'engineer' or 'designer'" |
| Career selected | CareerView slides in, SearchView hidden |
| Back pressed | SearchView returns, previous query cleared |

---

## 7. PathwayTimeline Layout

Visual horizontal strip (or vertical on narrow screens):

```
[ S4 – S5 ]  →  [ A Level ]  →  [ University ]
  CS 0478         CS 9618        Computer Science
  (or ICT 0417)   Ind. School    Software Eng.
                                 Artificial Intelligence
```

Implemented as a flex row of `StepNode` components connected by ChevronRight icons. Responsive: wraps to vertical column below `md` breakpoint.

---

## 8. Entry Requirements Display

Each career card does NOT show entry requirements — this keeps the card focused on aspiration, not gatekeeping. Entry requirements for CS/ICT are available on the printed leaflets distributed at the open day.

---

## 9. Out of Scope

- Student authentication or data persistence
- Admin interface for editing careers
- Print / PDF export
- Mobile-first design (laptop kiosk is primary device)
- Internet connectivity (fully offline)
- Animations beyond simple CSS transitions

---

## 10. File Structure

```
pathwayapp/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.ts
├── tsconfig.json
├── src/
│   ├── main.tsx
│   ├── App.tsx
│   ├── index.css              ← Tailwind directives + Inter font import
│   ├── data/
│   │   └── careers.ts         ← Career[] array + type definitions
│   └── components/
│       ├── Header.tsx
│       ├── SearchBar.tsx
│       ├── SearchDropdown.tsx
│       ├── CareerCard.tsx
│       ├── SubjectBadge.tsx
│       ├── PathwayTimeline.tsx
│       ├── SkillsList.tsx
│       ├── OtherSubjects.tsx
│       └── BackButton.tsx
└── docs/
    └── superpowers/
        └── specs/
            └── 2026-06-02-career-pathway-tool-design.md
```

---

## 11. Running the App

```bash
cd pathwayapp
npm install
npm run dev
# Open http://localhost:5173 in browser
```
