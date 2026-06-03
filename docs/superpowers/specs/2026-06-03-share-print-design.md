# Share & Print — Design Spec
**Date:** 2026-06-03
**Feature:** Email share + Print for CareerCard
**Author:** Kelvin Maina Wangari

---

## 1. Purpose

Students at the open day kiosk can take their career pathway with them by:
- **Email:** Generates a PDF of the career card → auto-downloads → opens `mailto:` prefilled so student can attach from Downloads and send to themselves.
- **Print:** Opens browser print dialog so student can print the card directly.

No backend required. All client-side.

---

## 2. Approach

**PDF generation:** `html2pdf.js` captures the existing rendered card DOM → produces a styled PDF matching the card layout. Zero layout duplication.

**Print:** `window.print()` with `@media print` CSS that hides navigation/share buttons and renders the card cleanly.

---

## 3. New Files

| File | Responsibility |
|---|---|
| `src/hooks/useExportCard.ts` | PDF generation logic, mailto builder, print trigger, `isGenerating` state |
| `src/components/ShareActions.tsx` | Email + Print buttons with Lucide Mail + Printer icons |
| `src/types/html2pdf.d.ts` | TypeScript module shim for `html2pdf.js` (no official @types) |

---

## 4. Modified Files

| File | Change |
|---|---|
| `src/components/CareerCard.tsx` | Add `cardRef` on card content div; render `<ShareActions>` at bottom of card |
| `src/index.css` | Add `@media print` block |

---

## 5. Hook: useExportCard

```typescript
// src/hooks/useExportCard.ts
export function useExportCard(
  cardRef: React.RefObject<HTMLDivElement>,
  career: Career
): {
  generateAndEmail: () => Promise<void>
  print: () => void
  isGenerating: boolean
}
```

**`generateAndEmail()` flow:**
1. Set `isGenerating = true`
2. Call `html2pdf()` on `cardRef.current` with config:
   - `filename`: `it-career-pathway-{career.id}.pdf`
   - `margin`: 10 (mm)
   - `image.type`: `'jpeg'`, `image.quality`: 0.95
   - `html2canvas.scale`: 2 (retina-quality capture)
   - `jsPDF`: `{ unit: 'mm', format: 'a4', orientation: 'portrait' }`
3. After PDF downloads: set `isGenerating = false`
4. Open `mailto:` via `window.open(mailtoUrl)`:
   - Subject: `IT Career Pathway – {career.title}`
   - Body: `Hi,\n\nPlease find my IT career pathway PDF in your Downloads folder.\n\nCareer: {career.title}\nRecommended subject: {subjectLabel}\n\n— Independent School IT Department`

**`print()` flow:** calls `window.print()` directly. No async state needed.

**`subjectLabel` mapping:**
- CS → `'Computer Science 0478'`
- ICT → `'ICT 0417'`
- Both → `'CS 0478 or ICT 0417'`

---

## 6. Component: ShareActions

```typescript
// src/components/ShareActions.tsx
interface Props {
  onEmail: () => Promise<void>
  onPrint: () => void
  isGenerating: boolean
}
```

Renders two outlined buttons in a row:
- **Email button:** Lucide `Mail` icon + `"Email pathway"` / `"Generating..."` (when `isGenerating`)
- **Print button:** Lucide `Printer` icon + `"Print pathway"`
- Both buttons: `data-no-print` attribute (hidden during print)
- Email button: `disabled` + muted style when `isGenerating`
- Style: `border border-slate-200 text-indigo-600 hover:bg-indigo-50` — secondary, doesn't compete with card content

---

## 7. CareerCard Changes

Add `useRef<HTMLDivElement>(null)` → `cardRef`. Attach to the inner white card div (`rounded-2xl bg-white ...`).

Render `<ShareActions>` **outside and below** the white card div — not inside it. This ensures `cardRef` captures only the card content (title, recommendation, skills, pathway, subjects) and the share buttons never appear in the generated PDF.

Final structure:
```
<div className="animate-fade-in w-full max-w-2xl">
  <BackButton data-no-print />         ← outside card, hidden on print
  <div ref={cardRef} className="mt-4 rounded-2xl bg-white ...">
    {/* all card content — this is what goes in the PDF */}
  </div>
  <ShareActions data-no-print ... />   ← below card, hidden on print
</div>
```

`BackButton` wrapper and `ShareActions` wrapper both get `data-no-print` attribute so they are hidden during browser print.

---

## 8. Print CSS

```css
@media print {
  [data-no-print] {
    display: none !important;
  }
  body {
    background: white;
  }
  .animate-fade-in {
    animation: none;
  }
}
```

---

## 9. TypeScript Shim

```typescript
// src/types/html2pdf.d.ts
declare module 'html2pdf.js' {
  function html2pdf(): Html2PdfWrapper
  function html2pdf(element: HTMLElement, options?: Html2PdfOptions): Html2PdfWrapper

  interface Html2PdfOptions {
    margin?: number | number[]
    filename?: string
    image?: { type?: string; quality?: number }
    html2canvas?: { scale?: number; useCORS?: boolean }
    jsPDF?: { unit?: string; format?: string; orientation?: string }
  }

  interface Html2PdfWrapper {
    set(options: Html2PdfOptions): Html2PdfWrapper
    from(element: HTMLElement): Html2PdfWrapper
    save(): Promise<void>
  }

  export = html2pdf
}
```

---

## 10. Dependencies

```bash
npm install html2pdf.js
```

html2pdf.js bundles html2canvas + jsPDF internally. No other new deps.

---

## 11. Out of Scope

- Server-side email delivery
- Email address input from student
- PDF preview before download
- Custom PDF branding/header (uses rendered card as-is)
- Share to other platforms (WhatsApp, QR code)

---

## 12. Testing

- `useExportCard` unit test: mock `html2pdf.js` and `window.print`, verify `isGenerating` state transitions and `mailto:` URL construction
- `ShareActions` component test: buttons render, email button disables when `isGenerating`, Lucide icons present, `data-no-print` attributes set
- No E2E test for actual PDF download (browser automation limitation)
