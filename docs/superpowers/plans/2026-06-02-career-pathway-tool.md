# Career Pathway Tool Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an interactive kiosk web app where S3 students type a career and see a full pathway card showing which IT subject (ICT 0417 or CS 0478) to choose, why, and how it leads to A Level and university.

**Architecture:** React + Vite + TypeScript SPA. Single `selectedCareer` state in `App.tsx` toggles between `SearchView` (fuzzy search with Fuse.js) and `CareerView` (full pathway card). All 28 career objects live in a static `src/data/careers.ts` file — no backend, no network calls.

**Tech Stack:** React 18, TypeScript, Vite, Tailwind CSS v3, Fuse.js, Lucide React, Vitest, React Testing Library

---

## File Map

| File | Responsibility |
|---|---|
| `src/data/careers.ts` | Career type + all 28 career objects |
| `src/components/Header.tsx` | School name + IT dept title bar |
| `src/components/SubjectBadge.tsx` | CS / ICT / Both coloured pill |
| `src/components/BackButton.tsx` | Arrow-left button, calls `onBack` |
| `src/components/SearchBar.tsx` | Controlled input + Fuse.js search logic |
| `src/components/SearchDropdown.tsx` | Results list (max 6) + no-results state |
| `src/components/SkillsList.tsx` | Bulleted list of skills from curriculum |
| `src/components/OtherSubjects.tsx` | Complementary subject chips |
| `src/components/PathwayTimeline.tsx` | S4–S5 → A Level → University strip |
| `src/components/CareerCard.tsx` | Composes all career view sub-components |
| `src/App.tsx` | State, renders SearchView or CareerView |
| `src/main.tsx` | React DOM mount |
| `src/index.css` | Tailwind directives + Inter font |
| `vite.config.ts` | Vite + Vitest config |
| `tailwind.config.ts` | Tailwind content paths |
| `src/test/setup.ts` | jest-dom matchers |

---

## Task 1: Project Scaffolding

**Files:**
- Create: `package.json`, `vite.config.ts`, `tailwind.config.ts`, `tsconfig.json`, `index.html`, `src/main.tsx`, `src/App.tsx`, `src/index.css`, `src/test/setup.ts`

- [ ] **Step 1: Scaffold Vite React TypeScript project**

```bash
cd "/home/kelvin/Documents/SCHOOL/BOOKS/Cambridge_IGCSE_Curri/IND SCHOOL/Pillars/Pathways/pathwayapp"
npm create vite@latest . -- --template react-ts
```

When prompted "Current directory is not empty. Remove existing files and continue?" choose **Yes** (only PDFs and docs exist there — they are safe as Vite only removes non-conflicting project files; verify docs/ survived after running).

- [ ] **Step 2: Install all dependencies**

```bash
npm install
npm install fuse.js lucide-react
npm install -D tailwindcss postcss autoprefixer @tailwindcss/forms
npm install -D vitest @vitest/ui @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
npx tailwindcss init -p
```

- [ ] **Step 3: Configure Vite + Vitest**

Replace `vite.config.ts` with:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
```

- [ ] **Step 4: Configure Tailwind**

Replace `tailwind.config.ts` (or `tailwind.config.js`) with:

```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
```

- [ ] **Step 5: Set up index.css**

Replace `src/index.css` with:

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;
```

- [ ] **Step 6: Set up Vitest jest-dom matchers**

Create `src/test/setup.ts`:

```typescript
import '@testing-library/jest-dom'
```

- [ ] **Step 7: Add test script to package.json**

Open `package.json`, find the `"scripts"` section, add:

```json
"test": "vitest run",
"test:watch": "vitest",
"test:ui": "vitest --ui"
```

- [ ] **Step 8: Clear boilerplate from App.tsx**

Replace `src/App.tsx` with:

```tsx
export default function App() {
  return <div>Career Pathway Tool</div>
}
```

- [ ] **Step 9: Update index.html to include Inter font preconnect**

In `index.html`, add inside `<head>` before the existing `<title>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<title>IT Career Pathways – Independent School</title>
```

- [ ] **Step 10: Verify dev server starts**

```bash
npm run dev
```

Expected: Server starts at `http://localhost:5173`, browser shows "Career Pathway Tool".

- [ ] **Step 11: Commit**

```bash
git init
git add .
git commit -m "feat: scaffold React + Vite + Tailwind + Vitest project"
```

---

## Task 2: Career Type Definitions & Data

**Files:**
- Create: `src/data/careers.ts`
- Create: `src/data/careers.test.ts`

- [ ] **Step 1: Write failing data integrity tests**

Create `src/data/careers.test.ts`:

```typescript
import { describe, it, expect } from 'vitest'
import { careers } from './careers'

describe('careers data', () => {
  it('has at least 28 entries', () => {
    expect(careers.length).toBeGreaterThanOrEqual(28)
  })

  it('every career has required fields', () => {
    careers.forEach((career) => {
      expect(career.id, `${career.title} missing id`).toBeTruthy()
      expect(career.title, `${career.id} missing title`).toBeTruthy()
      expect(career.aliases.length, `${career.id} needs aliases`).toBeGreaterThan(0)
      expect(career.category, `${career.id} missing category`).toBeTruthy()
      expect(['CS', 'ICT', 'Both']).toContain(career.recommendation)
      expect(career.recommendationReason.length, `${career.id} reason too short`).toBeGreaterThan(20)
      expect(career.skillsApplied.length, `${career.id} needs skills`).toBeGreaterThan(0)
      expect(career.pathway.igcse).toBeTruthy()
      expect(career.pathway.aLevel).toBeTruthy()
      expect(career.pathway.universityCourses.length).toBeGreaterThan(0)
      expect(career.pathway.otherSubjects.length).toBeGreaterThan(0)
      expect(career.description.length).toBeGreaterThan(20)
    })
  })

  it('all ids are unique', () => {
    const ids = careers.map((c) => c.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('all categories are from the approved list', () => {
    const validCategories = ['Technology', 'Healthcare', 'Business & Finance', 'Law & Government', 'Creative & Media', 'Engineering']
    careers.forEach((career) => {
      expect(validCategories).toContain(career.category)
    })
  })
})
```

- [ ] **Step 2: Run tests — expect FAIL**

```bash
npm test
```

Expected: FAIL — `Cannot find module './careers'`

- [ ] **Step 3: Create careers.ts with type and all 28 careers**

Create `src/data/careers.ts`:

```typescript
export type SubjectRecommendation = 'CS' | 'ICT' | 'Both'

export interface Career {
  id: string
  title: string
  aliases: string[]
  category: string
  recommendation: SubjectRecommendation
  recommendationReason: string
  skillsApplied: string[]
  pathway: {
    igcse: string
    aLevel: string
    universityCourses: string[]
    otherSubjects: string[]
  }
  description: string
}

export const careers: Career[] = [
  // ── Technology ──────────────────────────────────────────────
  {
    id: 'software-engineer',
    title: 'Software Engineer',
    aliases: ['software engineer', 'programmer', 'developer', 'coder', 'software developer', 'app developer'],
    category: 'Technology',
    recommendation: 'CS',
    recommendationReason:
      'Computer Science 0478 teaches you programming in Python and algorithm design — the exact foundations of software engineering. You will write real programs, design efficient solutions, and understand how computers execute code from the ground up.',
    skillsApplied: [
      'Python programming',
      'Algorithm design & pseudocode',
      'Problem decomposition',
      'Database queries (SQL)',
      'Computational thinking',
      'Debugging & testing',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Computer Science', 'Software Engineering', 'Information Systems'],
      otherSubjects: ['Mathematics', 'Physics', 'Further Mathematics'],
    },
    description:
      'Software engineers design, build and maintain applications, systems and tools used by millions of people worldwide.',
  },
  {
    id: 'ai-ml-engineer',
    title: 'AI / Machine Learning Engineer',
    aliases: ['ai engineer', 'machine learning', 'ml engineer', 'artificial intelligence', 'ai developer', 'deep learning'],
    category: 'Technology',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 introduces algorithms, data structures, and emerging technologies including AI and expert systems — the building blocks of machine learning. Strong mathematical and computational thinking from CS is essential for this fast-growing field.',
    skillsApplied: [
      'Algorithm design',
      'Python programming',
      'Logical reasoning',
      'Emerging technologies (AI & machine learning)',
      'Computational thinking',
      'Data representation',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Artificial Intelligence', 'Computer Science', 'Data Science', 'Mathematics & Computer Science'],
      otherSubjects: ['Mathematics', 'Further Mathematics', 'Physics'],
    },
    description:
      'AI and machine learning engineers build intelligent systems that learn from data — powering recommendation engines, medical diagnostics, and autonomous vehicles.',
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    aliases: ['data scientist', 'data analyst', 'data analysis', 'analytics', 'statistician'],
    category: 'Technology',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 develops the algorithmic thinking, database skills (SQL), and Python programming ability that underpin data science. The course\'s focus on data representation and computational problem-solving maps directly to professional data work.',
    skillsApplied: [
      'Database queries (SQL)',
      'Python programming',
      'Algorithm design',
      'Data representation',
      'Computational thinking',
      'Problem decomposition',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Data Science', 'Computer Science', 'Mathematics & Statistics', 'Business Analytics'],
      otherSubjects: ['Mathematics', 'Statistics', 'Business Studies'],
    },
    description:
      'Data scientists analyse large datasets to uncover patterns and insights that guide business decisions, medical research, and government policy.',
  },
  {
    id: 'cybersecurity-analyst',
    title: 'Cybersecurity Analyst',
    aliases: ['cybersecurity', 'cyber security', 'ethical hacker', 'security analyst', 'penetration tester', 'pen tester', 'hacker'],
    category: 'Technology',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 covers cybersecurity threats (DDoS, hacking, malware, phishing), encryption (symmetric and asymmetric), and network protocols — content that professional cybersecurity analysts use daily. This is one of the most in-demand careers globally.',
    skillsApplied: [
      'Cybersecurity threats & defences',
      'Symmetric & asymmetric encryption',
      'Network hardware & protocols',
      'Boolean logic',
      'Algorithm design',
      'Computational thinking',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Cybersecurity', 'Computer Science', 'Information Security', 'Digital Forensics'],
      otherSubjects: ['Mathematics', 'Physics'],
    },
    description:
      'Cybersecurity analysts protect organisations from digital attacks, data breaches, and malware by monitoring systems and designing defences.',
  },
  {
    id: 'game-developer',
    title: 'Game Developer',
    aliases: ['game developer', 'game designer', 'game programmer', 'video game', 'game dev', 'indie developer'],
    category: 'Technology',
    recommendation: 'CS',
    recommendationReason:
      'Game development is fundamentally programming and algorithm design. CS 0478 teaches Python programming, data structures (arrays), and computational thinking — the core skills behind game mechanics, physics engines, and AI behaviours in games.',
    skillsApplied: [
      'Python programming',
      'Algorithm design',
      'Arrays (1D and 2D)',
      'Boolean logic',
      'Problem decomposition',
      'Computational thinking',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Game Development', 'Computer Science', 'Software Engineering', 'Digital Media'],
      otherSubjects: ['Mathematics', 'Art & Design', 'Physics'],
    },
    description:
      'Game developers create the code, logic, and systems behind video games — from indie mobile games to AAA console titles.',
  },
  {
    id: 'web-designer',
    title: 'Web Designer',
    aliases: ['web designer', 'web developer', 'front end developer', 'frontend developer', 'website designer', 'html developer'],
    category: 'Technology',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 teaches HTML, CSS, and web authoring directly — you will build actual web pages using the same languages professional web designers use every day. The course also covers image handling, layout, and document production for professional-quality output.',
    skillsApplied: [
      'HTML (tables, images, hyperlinks, div tags)',
      'CSS (external stylesheets, fonts, backgrounds)',
      'Web authoring & page layout',
      'Working with images',
      'Document production',
      'Audience & copyright awareness',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Web Design & Development', 'Digital Media', 'Information Technology', 'Computing'],
      otherSubjects: ['Art & Design', 'Mathematics', 'Business Studies'],
    },
    description:
      'Web designers create the look, feel, and structure of websites — combining visual design with technical implementation using HTML and CSS.',
  },
  {
    id: 'network-engineer',
    title: 'Network Engineer',
    aliases: ['network engineer', 'network administrator', 'systems administrator', 'infrastructure engineer', 'networking'],
    category: 'Technology',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 teaches network hardware (NIC, MAC address, IP address, routers), protocols (HTTP/HTTPS, DNS), and data transmission (packet switching, error detection) — the technical foundations of professional network engineering.',
    skillsApplied: [
      'Network hardware (NIC, MAC address, IP, router)',
      'Data transmission protocols',
      'Packet switching & error detection',
      'Encryption & cybersecurity',
      'Hardware & embedded systems',
      'Algorithm design',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Network Engineering', 'Computer Science', 'Information Technology', 'Telecommunications'],
      otherSubjects: ['Mathematics', 'Physics'],
    },
    description:
      'Network engineers design, build and maintain the infrastructure that connects computers — from local office networks to global internet systems.',
  },
  {
    id: 'ux-designer',
    title: 'UX Designer',
    aliases: ['ux designer', 'ui designer', 'user experience', 'user interface', 'product designer', 'interaction designer'],
    category: 'Technology',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 develops practical digital skills — document production, presentation design, and database-driven interfaces — that give UX designers an understanding of how systems work alongside user needs. The course\'s emphasis on audience awareness directly applies to UX.',
    skillsApplied: [
      'Document production & layout',
      'Presentation design',
      'Database forms & reports',
      'eSafety & audience awareness',
      'Working with images',
      'Data presentation & visualisation',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['UX Design', 'Human-Computer Interaction', 'Digital Media', 'Information Technology'],
      otherSubjects: ['Art & Design', 'Business Studies', 'Psychology'],
    },
    description:
      'UX designers research how people use digital products and design interfaces that are intuitive, accessible, and enjoyable to use.',
  },
  {
    id: 'it-support',
    title: 'IT Support Technician',
    aliases: ['it support', 'tech support', 'helpdesk', 'it technician', 'computer technician', 'systems support'],
    category: 'Technology',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 provides broad knowledge of computer systems, input/output devices, storage, networks, and software — exactly the practical knowledge IT support professionals draw on daily. The course also covers eSafety and data security relevant to support roles.',
    skillsApplied: [
      'Computer systems & components',
      'Input/output/storage devices',
      'Networks & connectivity',
      'eSafety & data security',
      'File management',
      'Software applications (Word, Excel, Access)',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Information Technology', 'Computer Science', 'Network Administration', 'Business Information Systems'],
      otherSubjects: ['Business Studies', 'Mathematics'],
    },
    description:
      'IT support technicians help individuals and organisations troubleshoot and maintain computer systems, software, and networks.',
  },
  {
    id: 'digital-marketer',
    title: 'Digital Marketer',
    aliases: ['digital marketer', 'marketing', 'social media manager', 'seo specialist', 'content marketer', 'digital marketing'],
    category: 'Technology',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 develops spreadsheet skills for data analysis, presentation skills for campaign reporting, and an understanding of how digital systems and the internet work — all directly applicable to digital marketing roles where data drives decisions.',
    skillsApplied: [
      'Spreadsheets & data analysis',
      'Charts & data visualisation',
      'Presentation design',
      'Effects of IT on society & communication',
      'eSafety & audience awareness',
      'Document production',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Digital Marketing', 'Business Information Systems', 'Media Studies', 'Computing'],
      otherSubjects: ['Business Studies', 'English Language', 'Mathematics'],
    },
    description:
      'Digital marketers promote brands and products online using social media, email, search engines, and data analytics to reach target audiences.',
  },

  // ── Healthcare ───────────────────────────────────────────────
  {
    id: 'doctor',
    title: 'Doctor / Physician',
    aliases: ['doctor', 'physician', 'gp', 'general practitioner', 'surgeon', 'medicine', 'medical doctor'],
    category: 'Healthcare',
    recommendation: 'Both',
    recommendationReason:
      'Both subjects strengthen a medical career. CS 0478 prepares you for AI-driven diagnostics, medical data analysis, and understanding how expert systems work in healthcare. ICT 0417 gives you the digital literacy — records systems, databases, and data handling — used in every clinical setting.',
    skillsApplied: [
      'Emerging technologies & AI (CS)',
      'Expert systems in healthcare (CS)',
      'Database design & management (ICT)',
      'Data security & eSafety (ICT)',
      'Logical reasoning (CS)',
      'ICT applications in medicine (ICT)',
    ],
    pathway: {
      igcse: 'CS 0478 or ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Medicine', 'Biomedical Science', 'Health Informatics', 'Medical Data Science'],
      otherSubjects: ['Biology', 'Chemistry', 'Mathematics'],
    },
    description:
      'Doctors diagnose and treat illness across hospitals, clinics, and specialist services. Modern medicine increasingly relies on digital tools, AI diagnostics, and data.',
  },
  {
    id: 'medical-data-analyst',
    title: 'Medical Data Analyst',
    aliases: ['medical data analyst', 'health data analyst', 'clinical data analyst', 'biostatistician', 'health informatics'],
    category: 'Healthcare',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478\'s database, algorithm, and Python programming skills are central to medical data analysis. The course teaches SQL queries, data representation, and computational thinking that analysts use to extract meaning from patient datasets and improve outcomes.',
    skillsApplied: [
      'Database queries (SQL)',
      'Data representation',
      'Algorithm design',
      'Python programming',
      'Computational thinking',
      'Problem decomposition',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Data Science', 'Health Informatics', 'Computer Science', 'Statistics'],
      otherSubjects: ['Mathematics', 'Biology', 'Statistics'],
    },
    description:
      'Medical data analysts process and interpret clinical datasets to improve patient outcomes, guide research, and support hospital management decisions.',
  },
  {
    id: 'healthcare-it-manager',
    title: 'Healthcare IT Manager',
    aliases: ['healthcare it', 'health it', 'hospital it manager', 'clinical systems manager', 'nhs it'],
    category: 'Healthcare',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 covers the full range of digital systems in healthcare contexts: databases, networks, booking systems, and expert systems — all of which feature in the ICT 0417 curriculum under real-world ICT applications. This is the most directly relevant qualification for healthcare IT management.',
    skillsApplied: [
      'ICT applications in medicine & healthcare',
      'Database design & queries',
      'Networks & systems',
      'Data security & eSafety',
      'Systems life cycle',
      'File management',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Health Informatics', 'Information Technology', 'Business Information Systems', 'Healthcare Management'],
      otherSubjects: ['Biology', 'Business Studies', 'Mathematics'],
    },
    description:
      'Healthcare IT managers oversee digital systems in hospitals and clinics — from patient record systems to medical imaging software and network infrastructure.',
  },
  {
    id: 'pharmacist',
    title: 'Pharmacist',
    aliases: ['pharmacist', 'pharmacy', 'dispensing', 'pharmaceutical'],
    category: 'Healthcare',
    recommendation: 'Both',
    recommendationReason:
      'ICT 0417 covers database management and digital systems directly applicable to pharmacy stock and patient record systems. CS 0478 supports understanding of automated dispensing systems and the algorithmic logic behind drug interaction software.',
    skillsApplied: [
      'Database design & queries (ICT)',
      'Expert systems & automation (CS)',
      'Data security (ICT)',
      'ICT applications in medicine (ICT)',
      'Logical reasoning (CS)',
      'Spreadsheets for stock management (ICT)',
    ],
    pathway: {
      igcse: 'CS 0478 or ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Pharmacy', 'Pharmaceutical Sciences', 'Health Informatics', 'Biomedical Science'],
      otherSubjects: ['Chemistry', 'Biology', 'Mathematics'],
    },
    description:
      'Pharmacists dispense medicines, counsel patients, and manage pharmaceutical databases and inventory systems in hospitals and retail settings.',
  },
  {
    id: 'nurse',
    title: 'Nurse',
    aliases: ['nurse', 'nursing', 'registered nurse', 'healthcare assistant', 'midwife'],
    category: 'Healthcare',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 covers real-world healthcare IT applications including electronic patient records, booking systems, and data security — skills directly relevant to nursing practice in modern digital hospitals where digital record-keeping is standard.',
    skillsApplied: [
      'ICT applications in healthcare',
      'Database systems & records',
      'Data security & eSafety',
      'Document production',
      'Effects of IT on society',
      'File management',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Nursing', 'Health Informatics', 'Healthcare Studies', 'Biomedical Science'],
      otherSubjects: ['Biology', 'Chemistry', 'Sociology'],
    },
    description:
      'Nurses provide direct patient care and increasingly use digital systems for records, medication administration, and patient monitoring.',
  },

  // ── Business & Finance ───────────────────────────────────────
  {
    id: 'accountant',
    title: 'Accountant',
    aliases: ['accountant', 'accounting', 'bookkeeper', 'chartered accountant', 'auditor', 'tax advisor', 'finance'],
    category: 'Business & Finance',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417\'s spreadsheet skills — formulae, VLOOKUP, XLOOKUP, conditional formatting, charts, and data analysis — are the exact tools accountants use daily in Excel and Google Sheets. The database skills also apply directly to financial record systems.',
    skillsApplied: [
      'Spreadsheets (formulae, IF, VLOOKUP, XLOOKUP, HLOOKUP)',
      'Charts & data visualisation',
      'Conditional formatting, sorting & filtering',
      'Database design & queries',
      'Document production',
      'Data analysis',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Accounting', 'Finance', 'Business Information Systems', 'Economics'],
      otherSubjects: ['Mathematics', 'Business Studies', 'Economics'],
    },
    description:
      'Accountants manage financial records, prepare tax returns, and advise individuals and businesses on financial decisions.',
  },
  {
    id: 'financial-analyst',
    title: 'Financial Analyst',
    aliases: ['financial analyst', 'investment analyst', 'quantitative analyst', 'quant', 'portfolio manager', 'equity analyst'],
    category: 'Business & Finance',
    recommendation: 'Both',
    recommendationReason:
      'ICT 0417 provides advanced spreadsheet and data analysis skills used daily in financial modelling. CS 0478 supports the algorithmic thinking and data science techniques increasingly used in quantitative finance, automated trading, and risk analysis systems.',
    skillsApplied: [
      'Spreadsheets & functions (ICT)',
      'Data analysis & charts (ICT)',
      'Algorithm design (CS)',
      'Database queries (both)',
      'Computational thinking (CS)',
      'Conditional formatting & sorting (ICT)',
    ],
    pathway: {
      igcse: 'CS 0478 or ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Finance', 'Economics', 'Mathematics & Statistics', 'Business Analytics', 'Computer Science'],
      otherSubjects: ['Mathematics', 'Economics', 'Business Studies'],
    },
    description:
      'Financial analysts evaluate investment opportunities, market trends, and economic data to guide financial decisions for banks, companies, and investors.',
  },
  {
    id: 'fintech-developer',
    title: 'FinTech Developer',
    aliases: ['fintech', 'fin tech', 'financial technology', 'banking developer', 'payments developer', 'blockchain developer', 'crypto developer'],
    category: 'Business & Finance',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 covers blockchain and digital currency, cybersecurity, encryption, and programming — the exact technical foundations of financial technology. The course\'s blockchain topic is unique among IGCSE subjects and directly relevant to modern FinTech careers.',
    skillsApplied: [
      'Blockchain & digital currency',
      'Symmetric & asymmetric encryption',
      'Python programming',
      'Cybersecurity threats & solutions',
      'Algorithm design',
      'Network protocols (HTTP/HTTPS)',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Computer Science', 'FinTech', 'Mathematics & Computer Science', 'Software Engineering'],
      otherSubjects: ['Mathematics', 'Business Studies', 'Economics'],
    },
    description:
      'FinTech developers build the digital financial tools used by banks, payment services, and investment platforms — from mobile banking apps to cryptocurrency systems.',
  },
  {
    id: 'business-analyst',
    title: 'Business Analyst',
    aliases: ['business analyst', 'systems analyst', 'management consultant', 'operations analyst', 'process analyst'],
    category: 'Business & Finance',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 teaches the systems life cycle, database design, and how ICT shapes organisations — directly mapping to what business analysts do. The course\'s breadth across ICT applications, modelling, and digital communication mirrors the BA role.',
    skillsApplied: [
      'Systems life cycle',
      'Database design & queries',
      'ICT applications & modelling',
      'Spreadsheet analysis',
      'Document production',
      'Effects of IT on organisations',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Business Information Systems', 'Management Information Systems', 'Computer Science', 'Business Studies'],
      otherSubjects: ['Business Studies', 'Mathematics', 'Economics'],
    },
    description:
      'Business analysts identify organisational problems and design IT systems or process improvements that solve them — bridging business needs and technical solutions.',
  },
  {
    id: 'entrepreneur',
    title: 'Entrepreneur',
    aliases: ['entrepreneur', 'startup founder', 'startup', 'business owner', 'founder', 'self employed'],
    category: 'Business & Finance',
    recommendation: 'Both',
    recommendationReason:
      'Both subjects build skills entrepreneurs use. ICT 0417 gives you practical digital tools — spreadsheets, databases, web design, presentations — to run a business. CS 0478 enables you to build your own software products, automate processes, and understand the technical side of a tech startup.',
    skillsApplied: [
      'Web authoring HTML & CSS (ICT)',
      'Spreadsheets & financial modelling (ICT)',
      'Python programming (CS)',
      'Database systems (both)',
      'ICT applications in business (ICT)',
      'Problem decomposition (CS)',
    ],
    pathway: {
      igcse: 'CS 0478 or ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Computer Science', 'Business Information Systems', 'Entrepreneurship', 'Digital Business'],
      otherSubjects: ['Business Studies', 'Economics', 'Mathematics'],
    },
    description:
      'Entrepreneurs start and grow their own businesses — often using digital tools, online platforms, and data to reach customers and scale operations.',
  },

  // ── Law & Government ─────────────────────────────────────────
  {
    id: 'lawyer',
    title: 'Lawyer',
    aliases: ['lawyer', 'solicitor', 'barrister', 'attorney', 'legal', 'law', 'advocate'],
    category: 'Law & Government',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 builds strong document production, database research, and digital communication skills — all essential in legal practice. The course\'s coverage of data security, copyright, and eSafety also has direct legal relevance in an increasingly digital legal landscape.',
    skillsApplied: [
      'Document production & formatting',
      'Database research & queries',
      'eSafety & copyright law',
      'Data security',
      'Presentation design',
      'File management',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Law', 'Legal Technology', 'Business Information Systems', 'Criminal Justice'],
      otherSubjects: ['English Language', 'Business Studies', 'History'],
    },
    description:
      'Lawyers advise clients, draft legal documents, and represent individuals and organisations in legal proceedings. Digital research and document management are central to modern legal practice.',
  },
  {
    id: 'cybercrime-investigator',
    title: 'Cybercrime Investigator',
    aliases: ['cybercrime investigator', 'digital forensics', 'digital forensic analyst', 'cyber investigator', 'police cyber', 'forensics'],
    category: 'Law & Government',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 covers cybersecurity threats (hacking, malware, DDoS, phishing), encryption, and network protocols in depth — the exact technical knowledge cybercrime investigators apply when tracking attackers and analysing digital evidence.',
    skillsApplied: [
      'Cybersecurity threats & defences',
      'Encryption (symmetric & asymmetric)',
      'Network hardware & protocols',
      'Data representation',
      'Boolean logic',
      'Algorithm design',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Cybersecurity', 'Computer Science', 'Digital Forensics', 'Criminal Justice & Technology'],
      otherSubjects: ['Mathematics', 'Law', 'Physics'],
    },
    description:
      'Cybercrime investigators analyse digital evidence, track hackers, and support prosecutions of online fraud, data theft, and network intrusions.',
  },
  {
    id: 'policy-analyst',
    title: 'Policy Analyst',
    aliases: ['policy analyst', 'policy advisor', 'government analyst', 'research analyst', 'public policy', 'civil servant'],
    category: 'Law & Government',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417\'s data analysis, spreadsheet, and database skills are central to policy analysis work. The course\'s coverage of the effects of IT on society also gives policy analysts a direct understanding of the digital issues they will research and regulate.',
    skillsApplied: [
      'Spreadsheets & data analysis',
      'Database queries & reporting',
      'Effects of IT on society',
      'Document production',
      'Charts & data visualisation',
      'Data security & policy',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Public Policy', 'Political Science', 'Data Science', 'Economics', 'International Relations'],
      otherSubjects: ['Economics', 'Sociology', 'History', 'Mathematics'],
    },
    description:
      'Policy analysts research and evaluate government policies, using data and evidence to recommend improvements in areas from healthcare to education and technology regulation.',
  },

  // ── Creative & Media ─────────────────────────────────────────
  {
    id: 'graphic-designer',
    title: 'Graphic Designer',
    aliases: ['graphic designer', 'graphic design', 'visual designer', 'brand designer', 'illustrator', 'artist'],
    category: 'Creative & Media',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 covers working with images, page layout, document production, and presentation design — practical digital skills that transfer directly to graphic design work. The course also covers web design with HTML and CSS, expanding a graphic designer\'s digital skill set.',
    skillsApplied: [
      'Working with images & graphics',
      'Page layout & document design',
      'Document production & formatting',
      'Web authoring (HTML & CSS)',
      'Presentation design',
      'Audience & copyright awareness',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Graphic Design', 'Digital Media', 'Visual Communication', 'Web Design'],
      otherSubjects: ['Art & Design', 'Business Studies'],
    },
    description:
      'Graphic designers create visual content for print and digital media — logos, advertisements, website graphics, and brand identities.',
  },
  {
    id: 'journalist',
    title: 'Journalist / Content Creator',
    aliases: ['journalist', 'content creator', 'writer', 'reporter', 'blogger', 'youtuber', 'podcaster', 'media'],
    category: 'Creative & Media',
    recommendation: 'ICT',
    recommendationReason:
      'ICT 0417 builds document production, presentation, and digital communication skills essential for modern journalism. Understanding how digital media, the internet, and content platforms work — all covered in ICT — gives journalists a critical edge in the digital media landscape.',
    skillsApplied: [
      'Document production & formatting',
      'Presentation design',
      'Effects of IT on society & communication',
      'Web authoring (HTML & CSS)',
      'Working with images & media',
      'eSafety & copyright',
    ],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Journalism', 'Media Studies', 'Digital Media', 'Communications & Technology'],
      otherSubjects: ['English Language', 'Sociology', 'Business Studies'],
    },
    description:
      'Journalists and content creators research, write, and publish stories, videos, and digital content across news outlets, social media, and online platforms.',
  },
  {
    id: 'architect',
    title: 'Architect',
    aliases: ['architect', 'architecture', 'urban designer', 'building designer', 'cad designer'],
    category: 'Creative & Media',
    recommendation: 'Both',
    recommendationReason:
      'Modern architects use CAD (Computer-Aided Design) software and algorithmic design tools. CS 0478 develops the computational thinking and algorithm skills behind generative design software. ICT 0417 provides the practical digital tools — document production, presentation, and data management — used throughout architectural practice.',
    skillsApplied: [
      'Computational thinking & algorithms (CS)',
      'Problem decomposition (CS)',
      'Document production & layout (ICT)',
      'Presentation design (ICT)',
      'Working with images (ICT)',
      'Data representation (CS)',
    ],
    pathway: {
      igcse: 'CS 0478 or ICT 0417',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Architecture', 'Urban Design', 'Computational Design', 'Civil Engineering'],
      otherSubjects: ['Mathematics', 'Physics', 'Art & Design'],
    },
    description:
      'Architects design buildings and spaces — combining structural knowledge, aesthetics, and digital modelling tools to create functional and beautiful environments.',
  },

  // ── Engineering ──────────────────────────────────────────────
  {
    id: 'mechanical-engineer',
    title: 'Mechanical Engineer',
    aliases: ['mechanical engineer', 'mechanical engineering', 'robotics engineer', 'aerospace engineer', 'mechatronics'],
    category: 'Engineering',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 covers robotics, automated systems, algorithm design, and Boolean logic — the computational foundations of modern mechanical engineering. Robotics and embedded systems, taught in CS, are now central to mechanical and aerospace engineering practice.',
    skillsApplied: [
      'Robotics & automated systems',
      'Boolean logic & logic gates',
      'Algorithm design',
      'Hardware & embedded systems',
      'Logical reasoning',
      'Computational thinking',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Mechanical Engineering', 'Robotics', 'Aerospace Engineering', 'Mechatronics'],
      otherSubjects: ['Mathematics', 'Physics', 'Further Mathematics'],
    },
    description:
      'Mechanical engineers design and build physical systems and machines — from engines and robotics to medical devices and aerospace components.',
  },
  {
    id: 'electrical-engineer',
    title: 'Electrical / Electronics Engineer',
    aliases: ['electrical engineer', 'electronics engineer', 'circuit designer', 'embedded systems', 'hardware engineer', 'semiconductor'],
    category: 'Engineering',
    recommendation: 'CS',
    recommendationReason:
      'CS 0478 teaches Boolean algebra, logic gates (AND, OR, NOT, NAND, NOR, XOR), truth tables, and CPU/hardware architecture — the mathematical language of digital electronics and circuit design. This is the most directly relevant IGCSE subject for electrical engineering.',
    skillsApplied: [
      'Boolean logic & gates (AND, OR, NOT, NAND, NOR, XOR)',
      'Logic expressions & truth tables',
      'CPU architecture & hardware',
      'Data representation in binary & hexadecimal',
      'Embedded systems',
      'Algorithm design',
    ],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'Computer Science – Cambridge 9618',
      universityCourses: ['Electrical Engineering', 'Electronics', 'Computer Engineering', 'Telecommunications'],
      otherSubjects: ['Mathematics', 'Physics', 'Further Mathematics'],
    },
    description:
      'Electrical engineers design and build electrical systems — from power grids and circuits to semiconductors, microcontrollers, and consumer electronics.',
  },
]
```

- [ ] **Step 4: Run tests — expect PASS**

```bash
npm test
```

Expected: All 4 tests PASS.

- [ ] **Step 5: Commit**

```bash
git add src/data/careers.ts src/data/careers.test.ts
git commit -m "feat: add Career type and 28 career objects with full pathway data"
```

---

## Task 3: SubjectBadge Component

**Files:**
- Create: `src/components/SubjectBadge.tsx`
- Create: `src/components/SubjectBadge.test.tsx`

- [ ] **Step 1: Write failing tests**

Create `src/components/SubjectBadge.test.tsx`:

```tsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { SubjectBadge } from './SubjectBadge'

describe('SubjectBadge', () => {
  it('renders CS label', () => {
    render(<SubjectBadge recommendation="CS" />)
    expect(screen.getByText('Computer Science 0478')).toBeInTheDocument()
  })

  it('renders ICT label', () => {
    render(<SubjectBadge recommendation="ICT" />)
    expect(screen.getByText('ICT 0417')).toBeInTheDocument()
  })

  it('renders Both label', () => {
    render(<SubjectBadge recommendation="Both" />)
    expect(screen.getByText('CS 0478 or ICT 0417')).toBeInTheDocument()
  })

  it('applies indigo classes for CS', () => {
    const { container } = render(<SubjectBadge recommendation="CS" />)
    expect(container.firstChild).toHaveClass('bg-indigo-700')
  })

  it('applies teal classes for ICT', () => {
    const { container } = render(<SubjectBadge recommendation="ICT" />)
    expect(container.firstChild).toHaveClass('bg-teal-600')
  })

  it('applies violet classes for Both', () => {
    const { container } = render(<SubjectBadge recommendation="Both" />)
    expect(container.firstChild).toHaveClass('bg-violet-600')
  })
})
```

- [ ] **Step 2: Run tests — expect FAIL**

```bash
npm test
```

Expected: FAIL — `Cannot find module './SubjectBadge'`

- [ ] **Step 3: Implement SubjectBadge**

Create `src/components/SubjectBadge.tsx`:

```tsx
import type { SubjectRecommendation } from '../data/careers'

const config: Record<SubjectRecommendation, { label: string; className: string }> = {
  CS: {
    label: 'Computer Science 0478',
    className: 'bg-indigo-700 text-white',
  },
  ICT: {
    label: 'ICT 0417',
    className: 'bg-teal-600 text-white',
  },
  Both: {
    label: 'CS 0478 or ICT 0417',
    className: 'bg-violet-600 text-white',
  },
}

interface Props {
  recommendation: SubjectRecommendation
}

export function SubjectBadge({ recommendation }: Props) {
  const { label, className } = config[recommendation]
  return (
    <span className={`inline-block rounded-full px-4 py-1 text-sm font-semibold ${className}`}>
      {label}
    </span>
  )
}
```

- [ ] **Step 4: Run tests — expect PASS**

```bash
npm test
```

Expected: All SubjectBadge tests PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/SubjectBadge.tsx src/components/SubjectBadge.test.tsx
git commit -m "feat: add SubjectBadge component with CS/ICT/Both colour variants"
```

---

## Task 4: Header Component

**Files:**
- Create: `src/components/Header.tsx`
- Create: `src/components/Header.test.tsx`

- [ ] **Step 1: Write failing tests**

Create `src/components/Header.test.tsx`:

```tsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Header } from './Header'

describe('Header', () => {
  it('renders school name', () => {
    render(<Header />)
    expect(screen.getByText('Independent School')).toBeInTheDocument()
  })

  it('renders department title', () => {
    render(<Header />)
    expect(screen.getByText('IT Department – Career Pathways')).toBeInTheDocument()
  })

  it('has indigo background', () => {
    const { container } = render(<Header />)
    expect(container.firstChild).toHaveClass('bg-indigo-600')
  })
})
```

- [ ] **Step 2: Run tests — expect FAIL**

```bash
npm test
```

Expected: FAIL — `Cannot find module './Header'`

- [ ] **Step 3: Implement Header**

Create `src/components/Header.tsx`:

```tsx
import { Monitor } from 'lucide-react'

export function Header() {
  return (
    <header className="bg-indigo-600 text-white px-6 py-4 flex items-center gap-3">
      <Monitor className="h-6 w-6 flex-shrink-0" aria-hidden="true" />
      <div>
        <p className="text-sm font-medium text-indigo-200">Independent School</p>
        <p className="text-lg font-semibold leading-tight">IT Department – Career Pathways</p>
      </div>
    </header>
  )
}
```

- [ ] **Step 4: Run tests — expect PASS**

```bash
npm test
```

Expected: All Header tests PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/Header.tsx src/components/Header.test.tsx
git commit -m "feat: add Header component with indigo branding"
```

---

## Task 5: SearchBar Component

**Files:**
- Create: `src/components/SearchBar.tsx`
- Create: `src/components/SearchBar.test.tsx`

- [ ] **Step 1: Write failing tests**

Create `src/components/SearchBar.test.tsx`:

```tsx
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SearchBar } from './SearchBar'

describe('SearchBar', () => {
  it('renders search input with placeholder', () => {
    render(<SearchBar value="" onChange={vi.fn()} />)
    expect(screen.getByPlaceholderText(/doctor/i)).toBeInTheDocument()
  })

  it('calls onChange when user types', async () => {
    const onChange = vi.fn()
    render(<SearchBar value="" onChange={onChange} />)
    await userEvent.type(screen.getByRole('textbox'), 'eng')
    expect(onChange).toHaveBeenCalled()
  })

  it('displays current value', () => {
    render(<SearchBar value="doctor" onChange={vi.fn()} />)
    expect(screen.getByDisplayValue('doctor')).toBeInTheDocument()
  })

  it('shows search icon', () => {
    render(<SearchBar value="" onChange={vi.fn()} />)
    // Lucide Search icon renders as svg
    expect(document.querySelector('svg')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run tests — expect FAIL**

```bash
npm test
```

Expected: FAIL — `Cannot find module './SearchBar'`

- [ ] **Step 3: Implement SearchBar**

Create `src/components/SearchBar.tsx`:

```tsx
import { Search } from 'lucide-react'

interface Props {
  value: string
  onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: Props) {
  return (
    <div className="relative w-full max-w-xl">
      <Search
        className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400 pointer-events-none"
        aria-hidden="true"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="e.g. doctor, game developer, lawyer..."
        className="w-full rounded-xl border border-slate-200 bg-white py-4 pl-12 pr-4 text-base text-slate-900 placeholder-slate-400 shadow-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all"
        aria-label="Search for a career"
      />
    </div>
  )
}
```

- [ ] **Step 4: Run tests — expect PASS**

```bash
npm test
```

Expected: All SearchBar tests PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/SearchBar.tsx src/components/SearchBar.test.tsx
git commit -m "feat: add SearchBar component with Lucide search icon"
```

---

## Task 6: SearchDropdown Component

**Files:**
- Create: `src/components/SearchDropdown.tsx`
- Create: `src/components/SearchDropdown.test.tsx`

- [ ] **Step 1: Write failing tests**

Create `src/components/SearchDropdown.test.tsx`:

```tsx
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SearchDropdown } from './SearchDropdown'
import type { Career } from '../data/careers'

const mockCareers: Career[] = [
  {
    id: 'software-engineer',
    title: 'Software Engineer',
    aliases: ['programmer'],
    category: 'Technology',
    recommendation: 'CS',
    recommendationReason: 'CS teaches programming.',
    skillsApplied: ['Python'],
    pathway: {
      igcse: 'CS 0478',
      aLevel: 'CS 9618',
      universityCourses: ['Computer Science'],
      otherSubjects: ['Mathematics'],
    },
    description: 'Builds software.',
  },
  {
    id: 'web-designer',
    title: 'Web Designer',
    aliases: ['frontend'],
    category: 'Technology',
    recommendation: 'ICT',
    recommendationReason: 'ICT teaches HTML.',
    skillsApplied: ['HTML'],
    pathway: {
      igcse: 'ICT 0417',
      aLevel: 'CS 9618',
      universityCourses: ['Web Design'],
      otherSubjects: ['Art & Design'],
    },
    description: 'Designs websites.',
  },
]

describe('SearchDropdown', () => {
  it('renders career titles', () => {
    render(<SearchDropdown results={mockCareers} query="web" onSelect={vi.fn()} />)
    expect(screen.getByText('Software Engineer')).toBeInTheDocument()
    expect(screen.getByText('Web Designer')).toBeInTheDocument()
  })

  it('renders category for each result', () => {
    render(<SearchDropdown results={mockCareers} query="web" onSelect={vi.fn()} />)
    expect(screen.getAllByText('Technology')).toHaveLength(2)
  })

  it('calls onSelect with career when clicked', async () => {
    const onSelect = vi.fn()
    render(<SearchDropdown results={mockCareers} query="web" onSelect={onSelect} />)
    await userEvent.click(screen.getByText('Web Designer'))
    expect(onSelect).toHaveBeenCalledWith(mockCareers[1])
  })

  it('shows no-results message when results empty and query >= 3 chars', () => {
    render(<SearchDropdown results={[]} query="xyz" onSelect={vi.fn()} />)
    expect(screen.getByText(/No career found for/i)).toBeInTheDocument()
    expect(screen.getByText(/"xyz"/i)).toBeInTheDocument()
  })

  it('does not show no-results message when query is less than 3 chars', () => {
    render(<SearchDropdown results={[]} query="xy" onSelect={vi.fn()} />)
    expect(screen.queryByText(/No career found/i)).not.toBeInTheDocument()
  })

  it('renders nothing when results empty and query is empty', () => {
    const { container } = render(<SearchDropdown results={[]} query="" onSelect={vi.fn()} />)
    expect(container.firstChild).toBeNull()
  })
})
```

- [ ] **Step 2: Run tests — expect FAIL**

```bash
npm test
```

Expected: FAIL — `Cannot find module './SearchDropdown'`

- [ ] **Step 3: Implement SearchDropdown**

Create `src/components/SearchDropdown.tsx`:

```tsx
import { ChevronRight } from 'lucide-react'
import type { Career } from '../data/careers'

interface Props {
  results: Career[]
  query: string
  onSelect: (career: Career) => void
}

export function SearchDropdown({ results, query, onSelect }: Props) {
  if (results.length === 0 && query.length < 3) return null
  if (results.length === 0) {
    return (
      <div className="mt-2 w-full max-w-xl rounded-xl border border-slate-200 bg-white shadow-lg overflow-hidden">
        <div className="px-4 py-6 text-center text-slate-500 text-sm">
          <p>
            No career found for <span className="font-semibold text-slate-700">"{query}"</span>
          </p>
          <p className="mt-1 text-slate-400">Try "doctor", "engineer" or "designer"</p>
        </div>
      </div>
    )
  }

  return (
    <ul
      role="listbox"
      aria-label="Career search results"
      className="mt-2 w-full max-w-xl rounded-xl border border-slate-200 bg-white shadow-lg overflow-hidden divide-y divide-slate-100"
    >
      {results.map((career) => (
        <li key={career.id} role="option" aria-selected="false">
          <button
            onClick={() => onSelect(career)}
            className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-indigo-50 transition-colors focus:outline-none focus:bg-indigo-50"
          >
            <div>
              <p className="text-sm font-semibold text-slate-900">{career.title}</p>
              <p className="text-xs text-slate-500 mt-0.5">{career.category}</p>
            </div>
            <ChevronRight className="h-4 w-4 text-slate-400 flex-shrink-0" aria-hidden="true" />
          </button>
        </li>
      ))}
    </ul>
  )
}
```

- [ ] **Step 4: Run tests — expect PASS**

```bash
npm test
```

Expected: All SearchDropdown tests PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/SearchDropdown.tsx src/components/SearchDropdown.test.tsx
git commit -m "feat: add SearchDropdown with results list and no-results state"
```

---

## Task 7: BackButton Component

**Files:**
- Create: `src/components/BackButton.tsx`
- Create: `src/components/BackButton.test.tsx`

- [ ] **Step 1: Write failing tests**

Create `src/components/BackButton.test.tsx`:

```tsx
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BackButton } from './BackButton'

describe('BackButton', () => {
  it('renders back to search label', () => {
    render(<BackButton onBack={vi.fn()} />)
    expect(screen.getByText('Back to search')).toBeInTheDocument()
  })

  it('calls onBack when clicked', async () => {
    const onBack = vi.fn()
    render(<BackButton onBack={onBack} />)
    await userEvent.click(screen.getByRole('button'))
    expect(onBack).toHaveBeenCalledOnce()
  })
})
```

- [ ] **Step 2: Run tests — expect FAIL**

```bash
npm test
```

Expected: FAIL — `Cannot find module './BackButton'`

- [ ] **Step 3: Implement BackButton**

Create `src/components/BackButton.tsx`:

```tsx
import { ArrowLeft } from 'lucide-react'

interface Props {
  onBack: () => void
}

export function BackButton({ onBack }: Props) {
  return (
    <button
      onClick={onBack}
      className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-800 transition-colors focus:outline-none focus:underline"
    >
      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      Back to search
    </button>
  )
}
```

- [ ] **Step 4: Run tests — expect PASS**

```bash
npm test
```

Expected: All BackButton tests PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/BackButton.tsx src/components/BackButton.test.tsx
git commit -m "feat: add BackButton component"
```

---

## Task 8: SkillsList Component

**Files:**
- Create: `src/components/SkillsList.tsx`
- Create: `src/components/SkillsList.test.tsx`

- [ ] **Step 1: Write failing tests**

Create `src/components/SkillsList.test.tsx`:

```tsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { SkillsList } from './SkillsList'

describe('SkillsList', () => {
  const skills = ['Python programming', 'Algorithm design', 'SQL queries']

  it('renders all skills', () => {
    render(<SkillsList skills={skills} subject="CS" />)
    expect(screen.getByText('Python programming')).toBeInTheDocument()
    expect(screen.getByText('Algorithm design')).toBeInTheDocument()
    expect(screen.getByText('SQL queries')).toBeInTheDocument()
  })

  it('renders section heading with CS subject label', () => {
    render(<SkillsList skills={skills} subject="CS" />)
    expect(screen.getByText(/Skills you will use from CS 0478/i)).toBeInTheDocument()
  })

  it('renders section heading with ICT subject label', () => {
    render(<SkillsList skills={['HTML', 'CSS']} subject="ICT" />)
    expect(screen.getByText(/Skills you will use from ICT 0417/i)).toBeInTheDocument()
  })

  it('renders section heading for Both', () => {
    render(<SkillsList skills={['HTML', 'Python']} subject="Both" />)
    expect(screen.getByText(/Skills you will use from CS 0478 & ICT 0417/i)).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run tests — expect FAIL**

```bash
npm test
```

Expected: FAIL — `Cannot find module './SkillsList'`

- [ ] **Step 3: Implement SkillsList**

Create `src/components/SkillsList.tsx`:

```tsx
import { CheckCircle } from 'lucide-react'
import type { SubjectRecommendation } from '../data/careers'

const subjectLabel: Record<SubjectRecommendation, string> = {
  CS: 'CS 0478',
  ICT: 'ICT 0417',
  Both: 'CS 0478 & ICT 0417',
}

interface Props {
  skills: string[]
  subject: SubjectRecommendation
}

export function SkillsList({ skills, subject }: Props) {
  return (
    <section>
      <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500 mb-3">
        Skills you will use from {subjectLabel[subject]}
      </h3>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {skills.map((skill) => (
          <li key={skill} className="flex items-start gap-2 text-sm text-slate-700">
            <CheckCircle className="h-4 w-4 text-indigo-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
            {skill}
          </li>
        ))}
      </ul>
    </section>
  )
}
```

- [ ] **Step 4: Run tests — expect PASS**

```bash
npm test
```

Expected: All SkillsList tests PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/SkillsList.tsx src/components/SkillsList.test.tsx
git commit -m "feat: add SkillsList component"
```

---

## Task 9: OtherSubjects Component

**Files:**
- Create: `src/components/OtherSubjects.tsx`
- Create: `src/components/OtherSubjects.test.tsx`

- [ ] **Step 1: Write failing tests**

Create `src/components/OtherSubjects.test.tsx`:

```tsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { OtherSubjects } from './OtherSubjects'

describe('OtherSubjects', () => {
  it('renders all subject chips', () => {
    render(<OtherSubjects subjects={['Mathematics', 'Physics', 'Biology']} />)
    expect(screen.getByText('Mathematics')).toBeInTheDocument()
    expect(screen.getByText('Physics')).toBeInTheDocument()
    expect(screen.getByText('Biology')).toBeInTheDocument()
  })

  it('renders section heading', () => {
    render(<OtherSubjects subjects={['Mathematics']} />)
    expect(screen.getByText(/Other subjects that strengthen this path/i)).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run tests — expect FAIL**

```bash
npm test
```

Expected: FAIL — `Cannot find module './OtherSubjects'`

- [ ] **Step 3: Implement OtherSubjects**

Create `src/components/OtherSubjects.tsx`:

```tsx
interface Props {
  subjects: string[]
}

export function OtherSubjects({ subjects }: Props) {
  return (
    <section>
      <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500 mb-3">
        Other subjects that strengthen this path
      </h3>
      <div className="flex flex-wrap gap-2">
        {subjects.map((subject) => (
          <span
            key={subject}
            className="rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700"
          >
            {subject}
          </span>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Run tests — expect PASS**

```bash
npm test
```

Expected: All OtherSubjects tests PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/OtherSubjects.tsx src/components/OtherSubjects.test.tsx
git commit -m "feat: add OtherSubjects chip component"
```

---

## Task 10: PathwayTimeline Component

**Files:**
- Create: `src/components/PathwayTimeline.tsx`
- Create: `src/components/PathwayTimeline.test.tsx`

- [ ] **Step 1: Write failing tests**

Create `src/components/PathwayTimeline.test.tsx`:

```tsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { PathwayTimeline } from './PathwayTimeline'

const pathway = {
  igcse: 'CS 0478',
  aLevel: 'Computer Science – Cambridge 9618',
  universityCourses: ['Computer Science', 'Software Engineering'],
  otherSubjects: [],
}

describe('PathwayTimeline', () => {
  it('renders S4–S5 step with igcse value', () => {
    render(<PathwayTimeline pathway={pathway} />)
    expect(screen.getByText('S4 – S5')).toBeInTheDocument()
    expect(screen.getByText('CS 0478')).toBeInTheDocument()
  })

  it('renders A Level step', () => {
    render(<PathwayTimeline pathway={pathway} />)
    expect(screen.getByText('A Level')).toBeInTheDocument()
    expect(screen.getByText('Computer Science – Cambridge 9618')).toBeInTheDocument()
  })

  it('renders university step with courses', () => {
    render(<PathwayTimeline pathway={pathway} />)
    expect(screen.getByText('University')).toBeInTheDocument()
    expect(screen.getByText('Computer Science')).toBeInTheDocument()
    expect(screen.getByText('Software Engineering')).toBeInTheDocument()
  })
})
```

- [ ] **Step 2: Run tests — expect FAIL**

```bash
npm test
```

Expected: FAIL — `Cannot find module './PathwayTimeline'`

- [ ] **Step 3: Implement PathwayTimeline**

Create `src/components/PathwayTimeline.tsx`:

```tsx
import { ChevronRight, GraduationCap } from 'lucide-react'
import type { Career } from '../data/careers'

interface Props {
  pathway: Career['pathway']
}

interface StepProps {
  label: string
  content: string | string[]
}

function Step({ label, content }: StepProps) {
  return (
    <div className="flex flex-col min-w-0">
      <span className="text-xs font-semibold uppercase tracking-wide text-slate-400 mb-1">{label}</span>
      {Array.isArray(content) ? (
        <ul className="space-y-0.5">
          {content.map((item) => (
            <li key={item} className="text-sm font-medium text-slate-800">
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <span className="text-sm font-medium text-slate-800">{content}</span>
      )}
    </div>
  )
}

export function PathwayTimeline({ pathway }: Props) {
  return (
    <section>
      <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500 mb-3 flex items-center gap-2">
        <GraduationCap className="h-4 w-4" aria-hidden="true" />
        Your pathway
      </h3>
      <div className="flex flex-wrap items-start gap-3 rounded-xl border border-slate-100 bg-slate-50 p-4">
        <Step label="S4 – S5" content={pathway.igcse} />
        <ChevronRight className="h-4 w-4 text-slate-300 mt-5 flex-shrink-0" aria-hidden="true" />
        <Step label="A Level" content={pathway.aLevel} />
        <ChevronRight className="h-4 w-4 text-slate-300 mt-5 flex-shrink-0" aria-hidden="true" />
        <Step label="University" content={pathway.universityCourses} />
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Run tests — expect PASS**

```bash
npm test
```

Expected: All PathwayTimeline tests PASS.

- [ ] **Step 5: Commit**

```bash
git add src/components/PathwayTimeline.tsx src/components/PathwayTimeline.test.tsx
git commit -m "feat: add PathwayTimeline component"
```

---

## Task 11: CareerCard Component

**Files:**
- Create: `src/components/CareerCard.tsx`
- Create: `src/components/CareerCard.test.tsx`

- [ ] **Step 1: Write failing tests**

Create `src/components/CareerCard.test.tsx`:

```tsx
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CareerCard } from './CareerCard'
import type { Career } from '../data/careers'

const mockCareer: Career = {
  id: 'software-engineer',
  title: 'Software Engineer',
  aliases: ['programmer'],
  category: 'Technology',
  recommendation: 'CS',
  recommendationReason: 'CS teaches Python programming and algorithms — the exact foundations of software engineering.',
  skillsApplied: ['Python programming', 'Algorithm design'],
  pathway: {
    igcse: 'CS 0478',
    aLevel: 'Computer Science – Cambridge 9618',
    universityCourses: ['Computer Science', 'Software Engineering'],
    otherSubjects: ['Mathematics', 'Physics'],
  },
  description: 'Software engineers design and build applications.',
}

describe('CareerCard', () => {
  it('renders career title', () => {
    render(<CareerCard career={mockCareer} onBack={vi.fn()} />)
    expect(screen.getByText('Software Engineer')).toBeInTheDocument()
  })

  it('renders career description', () => {
    render(<CareerCard career={mockCareer} onBack={vi.fn()} />)
    expect(screen.getByText('Software engineers design and build applications.')).toBeInTheDocument()
  })

  it('renders category badge', () => {
    render(<CareerCard career={mockCareer} onBack={vi.fn()} />)
    expect(screen.getByText('Technology')).toBeInTheDocument()
  })

  it('renders recommendation reason', () => {
    render(<CareerCard career={mockCareer} onBack={vi.fn()} />)
    expect(screen.getByText(/CS teaches Python programming/i)).toBeInTheDocument()
  })

  it('renders subject badge', () => {
    render(<CareerCard career={mockCareer} onBack={vi.fn()} />)
    expect(screen.getByText('Computer Science 0478')).toBeInTheDocument()
  })

  it('renders skills', () => {
    render(<CareerCard career={mockCareer} onBack={vi.fn()} />)
    expect(screen.getByText('Python programming')).toBeInTheDocument()
    expect(screen.getByText('Algorithm design')).toBeInTheDocument()
  })

  it('renders other subjects', () => {
    render(<CareerCard career={mockCareer} onBack={vi.fn()} />)
    expect(screen.getByText('Mathematics')).toBeInTheDocument()
    expect(screen.getByText('Physics')).toBeInTheDocument()
  })

  it('calls onBack when back button clicked', async () => {
    const onBack = vi.fn()
    render(<CareerCard career={mockCareer} onBack={onBack} />)
    await userEvent.click(screen.getByText('Back to search'))
    expect(onBack).toHaveBeenCalledOnce()
  })
})
```

- [ ] **Step 2: Run tests — expect FAIL**

```bash
npm test
```

Expected: FAIL — `Cannot find module './CareerCard'`

- [ ] **Step 3: Implement CareerCard**

Create `src/components/CareerCard.tsx`:

```tsx
import type { Career } from '../data/careers'
import { BackButton } from './BackButton'
import { SubjectBadge } from './SubjectBadge'
import { SkillsList } from './SkillsList'
import { PathwayTimeline } from './PathwayTimeline'
import { OtherSubjects } from './OtherSubjects'

interface Props {
  career: Career
  onBack: () => void
}

export function CareerCard({ career, onBack }: Props) {
  return (
    <div className="animate-fade-in w-full max-w-2xl">
      <BackButton onBack={onBack} />

      <div className="mt-4 rounded-2xl bg-white shadow-lg border border-slate-100 overflow-hidden">
        {/* Header */}
        <div className="border-b border-slate-100 px-6 py-5">
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-2xl font-bold text-slate-900">{career.title}</h2>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 flex-shrink-0 mt-1">
              {career.category}
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">{career.description}</p>
        </div>

        <div className="px-6 py-5 space-y-6">
          {/* Recommendation */}
          <section>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500 mb-3">
              Recommended IT subject
            </h3>
            <div className="flex flex-col gap-3 rounded-xl border border-indigo-100 bg-indigo-50 p-4">
              <SubjectBadge recommendation={career.recommendation} />
              <p className="text-sm text-slate-700 leading-relaxed">{career.recommendationReason}</p>
            </div>
          </section>

          {/* Skills */}
          <SkillsList skills={career.skillsApplied} subject={career.recommendation} />

          {/* Pathway */}
          <PathwayTimeline pathway={career.pathway} />

          {/* Other subjects */}
          <OtherSubjects subjects={career.pathway.otherSubjects} />
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 4: Add `animate-fade-in` to Tailwind config**

Open `tailwind.config.ts` and replace with:

```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './index.html',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.25s ease-out forwards',
      },
    },
  },
  plugins: [],
}

export default config
```

- [ ] **Step 5: Run tests — expect PASS**

```bash
npm test
```

Expected: All CareerCard tests PASS.

- [ ] **Step 6: Commit**

```bash
git add src/components/CareerCard.tsx src/components/CareerCard.test.tsx tailwind.config.ts
git commit -m "feat: add CareerCard composition component with fade-in animation"
```

---

## Task 12: App State & Search Integration

**Files:**
- Modify: `src/App.tsx`
- Create: `src/App.test.tsx`

- [ ] **Step 1: Write failing integration tests**

Create `src/App.test.tsx`:

```tsx
import { describe, it, expect } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('App', () => {
  it('renders search view by default', () => {
    render(<App />)
    expect(screen.getByPlaceholderText(/doctor/i)).toBeInTheDocument()
  })

  it('renders Header', () => {
    render(<App />)
    expect(screen.getByText('IT Department – Career Pathways')).toBeInTheDocument()
  })

  it('shows dropdown results when typing a known career', async () => {
    render(<App />)
    await userEvent.type(screen.getByRole('textbox'), 'software')
    await waitFor(() => {
      expect(screen.getByText('Software Engineer')).toBeInTheDocument()
    })
  })

  it('shows career card when result is selected', async () => {
    render(<App />)
    await userEvent.type(screen.getByRole('textbox'), 'software')
    await waitFor(() => screen.getByText('Software Engineer'))
    await userEvent.click(screen.getByText('Software Engineer'))
    await waitFor(() => {
      expect(screen.getByText('Back to search')).toBeInTheDocument()
    })
  })

  it('returns to search view when back button clicked', async () => {
    render(<App />)
    await userEvent.type(screen.getByRole('textbox'), 'software')
    await waitFor(() => screen.getByText('Software Engineer'))
    await userEvent.click(screen.getByText('Software Engineer'))
    await waitFor(() => screen.getByText('Back to search'))
    await userEvent.click(screen.getByText('Back to search'))
    await waitFor(() => {
      expect(screen.getByPlaceholderText(/doctor/i)).toBeInTheDocument()
    })
  })

  it('shows no-results message for unrecognised career', async () => {
    render(<App />)
    await userEvent.type(screen.getByRole('textbox'), 'zzz')
    await waitFor(() => {
      expect(screen.getByText(/No career found for/i)).toBeInTheDocument()
    })
  })
})
```

- [ ] **Step 2: Run tests — expect FAIL**

```bash
npm test
```

Expected: FAIL — App renders placeholder "Career Pathway Tool" with no search input.

- [ ] **Step 3: Implement App.tsx**

Replace `src/App.tsx` with:

```tsx
import { useState, useEffect, useRef } from 'react'
import Fuse from 'fuse.js'
import { careers, type Career } from './data/careers'
import { Header } from './components/Header'
import { SearchBar } from './components/SearchBar'
import { SearchDropdown } from './components/SearchDropdown'
import { CareerCard } from './components/CareerCard'

const fuse = new Fuse(careers, {
  keys: [
    { name: 'title', weight: 0.5 },
    { name: 'aliases', weight: 0.4 },
    { name: 'category', weight: 0.1 },
  ],
  threshold: 0.35,
  minMatchCharLength: 2,
  ignoreLocation: true,
})

export default function App() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Career[]>([])
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (query.length < 2) {
      setResults([])
      return
    }
    const found = fuse.search(query).slice(0, 6).map((r) => r.item)
    setResults(found)
  }, [query])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setResults([])
      }
    }
    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') setResults([])
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  function handleSelect(career: Career) {
    setSelectedCareer(career)
    setQuery('')
    setResults([])
  }

  function handleBack() {
    setSelectedCareer(null)
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex flex-col">
      <Header />

      <main className="flex flex-1 flex-col items-center px-4 py-12">
        {selectedCareer ? (
          <CareerCard career={selectedCareer} onBack={handleBack} />
        ) : (
          <div className="w-full max-w-xl flex flex-col items-center gap-2" ref={containerRef}>
            <h1 className="text-3xl font-bold text-slate-900 text-center mb-6">
              What career are you interested in?
            </h1>
            <SearchBar value={query} onChange={setQuery} />
            <SearchDropdown results={results} query={query} onSelect={handleSelect} />
          </div>
        )}
      </main>
    </div>
  )
}
```

- [ ] **Step 4: Run all tests — expect PASS**

```bash
npm test
```

Expected: All tests across all files PASS.

- [ ] **Step 5: Commit**

```bash
git add src/App.tsx src/App.test.tsx
git commit -m "feat: wire App state — fuzzy search, career selection, back navigation"
```

---

## Task 13: Final Verification

**Files:** None modified — verification only

- [ ] **Step 1: Run full test suite**

```bash
npm test
```

Expected: All tests PASS. No failures.

- [ ] **Step 2: Start dev server**

```bash
npm run dev
```

Open `http://localhost:5173` in browser.

- [ ] **Step 3: Manual verification checklist**

Verify each item in the browser:

- [ ] Header shows "IT Department – Career Pathways" on indigo background
- [ ] Search input centred with "What career are you interested in?" heading
- [ ] Typing "doctor" shows "Doctor / Physician" in dropdown
- [ ] Typing "programmer" shows "Software Engineer" (alias match)
- [ ] Typing "zzz" shows no-results message with the search term quoted
- [ ] Clicking a career shows full pathway card with title, recommendation pill, skills, timeline, and other subjects
- [ ] CS careers show indigo pill labelled "Computer Science 0478"
- [ ] ICT careers show teal pill labelled "ICT 0417"
- [ ] "Both" careers show violet pill labelled "CS 0478 or ICT 0417"
- [ ] Career card animates in (fade + slight upward slide)
- [ ] "Back to search" button returns to empty search view
- [ ] No emojis visible anywhere — only Lucide SVG icons
- [ ] PathwayTimeline shows S4–S5 → A Level → University with correct data

- [ ] **Step 4: Final commit**

```bash
git add .
git commit -m "feat: career pathway tool complete — 28 careers, fuzzy search, full pathway cards"
```
