# JobTrack — Unified Candidate Status Hub

A unified application tracking hub that keeps job candidates informed. Partner companies' HR teams push real-time stage updates, verification confirmations, and clear next steps so candidates always know whether their application was received, where it stands, and what to do next.

## The Problem

When candidates apply to multiple companies, they often hear nothing for days and have no visibility into whether their application was received, what stage it is at, or whether any action is required from them. Checking multiple separate career portals or waiting silently for emails leads to uncertainty and missed deadlines.

## Key Features

### 1. Candidate Status Hub (Default View)
- **Summary KPI Cards**: Live counts for *Total Applications*, *Action Required*, *In Progress*, and *Offers Accepted / Extended*.
- **Filter & Search**: Filter by *All*, *Action Required*, *In Progress*, or *Final Decisions*, plus search by company, role, or Application ID.
- **Receipt & Verification Box**: Explicitly confirms `Application Received: Yes (date)` and `Verification Status` (`Pending Initial Check` or `Verified by Company HR`).
- **4-Step Visual Progress Stepper**: Clear stage progression across `Received → Verified → Interview → Final Decision`.
- **Action & Next Step Banner**: Color-coded status banner (`Action Required From You`, `No Action Needed Right Now`, `Offer Confirmed`, or `Application Closed`) with exact next-step instructions and an expected update date.
- **Interactive Candidate Action Button**: Candidates can complete pending tasks (such as confirming an interview slot or accepting a digital offer letter) in one click, updating the status and logging a timestamped entry.
- **Update History Timeline**: Chronological log of updates from partner HR teams and candidate confirmations.

### 2. Apply for Jobs Page
- Editable **Candidate Profile** (`Full Name`, `Email`) persisted in `localStorage`.
- Open partner roles (*Grab Malaysia*, *Maybank*, *Shopee*, *Petronas Digital*) with **1-Click Apply** that creates a tracked application at the `Received` stage with a 2-working-day expected update window.

### 3. Company HR Portal (Demo View)
- Filter applicants by Company HR team.
- Update pipeline stage (`Received`, `Verified / Under Review`, `Interview`, `Accepted`, `Rejected`) with smart auto-filled default next-step messages and expected update dates (fully editable).
- Toggle whether candidate action is required, customize the action button label, and push updates directly to the Candidate Status Hub.

### 4. Persistent Demo Data
- Pre-loaded with 4 realistic partner applications covering all pipeline stages on first load.
- Shared state persisted in `localStorage`, with a **Reset Demo Data** button in the navbar to restore the initial state anytime.

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **State Persistence**: Browser `localStorage`

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Run TypeScript check
npm run lint
```

## Project Structure

```text
├── index.html
├── metadata.json
├── package.json
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── types.ts
    ├── data/
    │   └── demoData.ts
    ├── utils/
    │   └── storage.ts
    └── components/
        ├── ApplyJobsPage.tsx
        ├── CandidateHub.tsx
        ├── CompanyHrPortal.tsx
        ├── CompanyMark.tsx
        ├── Navbar.tsx
        └── StageBadge.tsx
```
