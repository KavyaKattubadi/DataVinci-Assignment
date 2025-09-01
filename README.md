# DataVinci Assignment — Full Solution (React + Vite)

This repo contains:

- **Task 1:** A responsive layout (Desktop & Mobile) that mirrors a typical product dashboard: sticky navbar with hamburger menu, hero split panel, KPI cards in a responsive grid (3 → 2 → 1 at breakpoints), and accessible components.
- **Task 2:** A fully working **nested checkbox** component with **Select All**, parent, and child logic including **indeterminate** states and bidirectional propagation.
- **Task 3:** Loom outline to record your 3–5 minute walkthrough.

## 🔧 Tech Stack
- React 18 + Vite
- Vanilla CSS with Flexbox & Grid, mobile-first media queries
- No extra runtime dependencies

## ▶️ Running Locally

```bash
# 1) Install
npm install

# 2) Start dev server
npm run dev

# 3) Open the printed local URL in the terminal (usually http://localhost:5173)
```

## 📐 Task 1 — Responsive Layout

- Navbar (desktop links, mobile hamburger; keyboard focus + accessible labels).
- Hero split: text + CTA on left, status/kpi cards on right (stacks on mobile).
- Cards grid: 3 columns on desktop, 2 on tablet (≤1024px), 1 on mobile (≤768px).
- WCAG-aware contrast, minimum tap target sizes, and sticky nav.
- Test with Chrome DevTools device toolbar for a **pixel-tight** match to the Figma spacing and type scale. Adjust CSS tokens if your reviewers request 1:1 values.

## ☑️ Task 2 — Nested Checkbox Logic

Features:
- **Select All** toggles all nodes.
- **Parent** toggles all descendants.
- **Child** selections bubble up: parent becomes **checked / indeterminate / unchecked** accordingly.
- Uses a `Set` of checked IDs, plus small tree utilities in `src/checkboxUtils.js`.
- Accessibility: `aria-checked="mixed"` is set when indeterminate.

Key files:
- `src/pages/CheckboxDemo.jsx`
- `src/components/CheckboxTree.jsx`
- `src/checkboxUtils.js`

## 🎥 Task 3 — Loom Walkthrough Script (3–5 min)

**Intro (30s)**
- Name, role, summary of tasks completed.

**Code (1–2 min)**
- Show `Home.jsx` (responsive layout) and CSS breakpoints in `styles/global.css`.
- Show `CheckboxTree.jsx` and `checkboxUtils.js` explaining three-state logic and `indeterminate` refs.

**Demo (1–2 min)**
- Desktop view → resize to mobile → show hamburger menu & grid collapsing.
- Checkbox: Select All → Fruits → individual items. Watch parent state change.

**Closing (15s)**
- Summarize and mention improvements (aria-live updates, test suite with React Testing Library, snapshot tests, optional Tailwind or shadcn UI).

## ✅ Checklist

- [x] Desktop & Mobile responsive layout
- [x] Nested checkbox with Select All, parent/child logic, indeterminate
- [x] Loom outline provided

---

If your reviewers require absolute pixel parity with a specific Figma, tweak spacing/typography in `:root` tokens or swap in Tailwind without changing component structure.
