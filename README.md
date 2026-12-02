# ARIA INDUSTRY — Enterprise AI Assistant Platform (Frontend Demo)

An interactive, bilingual (**English LTR / Persian RTL**) enterprise AI assistant SaaS demo built for **ARIA INDUSTRY**, a fictional ~150-employee industrial equipment manufacturing and trading company.

> **Demo Notice:** This repository is a **frontend-only portfolio and product demonstration**. All user roles, documents, analytics, credits, and AI chat responses are simulated locally in browser memory and `localStorage`. No backend server, database, or live external AI API is connected.

## Technology Stack

- **React 18** + **TypeScript 5**
- **Vite 5** (`base: './'` for universal GitHub Pages compatibility)
- **CSS Design Tokens** (Light & Dark themes, full RTL & LTR support)
- **Lucide React** icons & custom responsive SVG charts

## Features Included

- **Demo Login & Role Simulation:** Instant login and role switching across **System Administrator**, **Department Manager**, and **Regular Employee** with role-scoped navigation and dashboards.
- **Enterprise AI Assistant (`DEMO MODE`):** Multi-conversation history, search, context department selector, copy, regenerate, thumbs feedback, suggested prompts, and keyword-grounded responses linking to local sample documents.
- **6 Department Assistants:** Dedicated interactive workspaces for HR, Sales, Finance, IT Support, Warehouse, and Procurement.
- **Smart Document Center:** Browse, search, filter by department/type, preview structured sample policies/reports, ask the AI assistant about a document, and simulate new document uploads.
- **User Management (Admin):** Searchable, filterable, sortable employee directory with Add, Edit, Detail view, and Activate/Deactivate persisted in `localStorage`.
- **Analytics & Reports:** Dynamic date-range and department filters updating SVG trend charts, bar breakdowns, donut distribution, and simulated demo credit allocation.
- **Notifications & Settings:** Interactive notification center plus profile, language (`EN`/`FA`), Light/Dark theme, notification toggles, simulated security info, and reset-to-defaults control.

## Demo Login Credentials

| Role | Email | Password |
|---|---|---|
| System Administrator | `admin@ariaindustry.com` | `AriaAdmin!2026` |
| Department Manager | `manager@ariaindustry.com` | `AriaMgr!2026` |
| Regular Employee | `employee@ariaindustry.com` | `AriaEmp!2026` |

## Installation & Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## GitHub Pages Deployment

1. Push this project (including `.github/workflows/deploy.yml`) to the `main` branch of your GitHub repository.
2. Open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Every push to `main` automatically builds and publishes `./dist`. Because `vite.config.ts` uses `base: './'` and navigation uses hash URLs (`#/dashboard`, `#/assistant`, etc.), refreshing or deep-linking never produces 404 errors.

## Demo-Only Limitations

- Authentication and role switching are simulated on the client for demonstration purposes only.
- AI responses use deterministic local keyword matching against predefined sample company documents rather than a live LLM.
- Document uploads, user edits, and notification preferences persist only in the current browser's `localStorage`.
