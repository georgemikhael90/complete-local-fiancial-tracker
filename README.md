# Personal Financial Tracker

A complete personal finance workspace for day-to-day money management and long-term planning.

This app includes:
- Finance tracking (accounts, income, expenses, transfers, recurring transactions)
- Mortgage tracking
- Auto loan tracking
- Student loan tracking
- Financial planning tools
- Data import/export and cloud-friendly save/load workflows

## Languages and Technology

- JavaScript (application logic)
- HTML (app structure)
- CSS (UI styling and responsive layout)
- Service Worker for offline-ready behavior
- Chart.js for visual analytics
- SheetJS (`xlsx`) for Excel import/export
- OneDrive integration through Microsoft OAuth and Graph API

## Key Features

- Unified dashboard with organized tracker tabs
- Account-aware transaction tracking with before/after balance visibility
- Recurring transaction engine
- Editable records with reset and new-user flows
- File-based backup and restore
- Excel import/export for reporting and portability
- OneDrive connect/save/load support
- Mobile-friendly layout with tools/settings controls

## Setup

### Run locally (laptop or desktop)

1. Clone the repository:
   ```bash
   git clone https://github.com/georgemikhael90/complete-local-fiancial-tracker.git
   cd complete-local-fiancial-tracker
   ```
2. Start any local static server in this folder.
3. Open `index.html` through the local server URL.

## iPhone Setup

You can use this app on iPhone in two ways:

### Option 1: Web app (Safari, no Xcode required)

1. Open the hosted app URL in Safari.
2. Tap Share.
3. Tap Add to Home Screen.
4. Launch from Home Screen for full-screen app behavior.

### Option 2: Native iOS install (Xcode workflow)

If you are using the native iOS wrapper project in your workspace, build/install it through Xcode with your Apple developer signing profile.

## Save, Import, and Backup

### Files-based save/load

Use:
- Save Excel (Files)
- Import Excel (Files)
- Save Backup (Files)
- Load Backup (Files)

When the iOS Files picker opens, you can choose storage locations such as:
- iCloud Drive
- OneDrive (if enabled in Files app)
- On My iPhone

### OneDrive direct sync

Use:
- Connect OneDrive
- Save to OneDrive
- Load from OneDrive

After first sign-in, the app can reuse your saved OneDrive auth session.

## How to Use

1. Create accounts first (debit/credit and opening balances).
2. Add income and expense entries.
3. Record transfers and recurring items.
4. Open mortgage, auto loan, and student loan trackers for debt planning.
5. Use filters, charts, and exports for reporting.
6. Save backups regularly to Files or OneDrive.

## Data and Privacy

- Your finance data is managed by you.
- Personal export files are intentionally ignored from git tracking (`finance-data-*.json`).
- Keep your OneDrive app credentials private.

## Repository Notes

- Main entry: `index.html`
- Core logic: `app.js`
- Styling: `styles.css`
- PWA metadata: `manifest.json`, `service-worker.js`
