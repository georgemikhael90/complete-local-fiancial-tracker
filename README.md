# Personal Financial Tracker

A complete personal finance workspace for daily money management and long-term planning, with the same core experience available on web and iPhone.

## Platform Coverage

- Web app (desktop and mobile browser)
- iOS wrapper app (SwiftUI + WKWebView mirror of the web app)

## Core Modules

- Finance tracker (Accounts, Income, Expenses, Transfers, Recurring)
- Mortgage tracker
- Auto loan tracker
- Student loan tracker
- Planning and analytics tools

## New Capture and OCR Features

- Capture receipt from iPhone camera or upload an image
- Extract and suggest:
  - Total Tax
  - Total Paid
- Apply extracted values directly to a selected Expense entry
- Capture/upload a check image for Deposit flow
- Apply extracted values directly to Income entries
- Tax is tracked as a dedicated value in Income and Expense tables

## Languages and Technology

- HTML
- CSS
- JavaScript
- Swift / SwiftUI (iOS wrapper)
- Vision OCR (native iOS text recognition bridge)
- Tesseract.js fallback OCR in browser
- Chart.js
- SheetJS (`xlsx`)
- Service Worker (offline-ready behavior)
- Microsoft Graph + OAuth for OneDrive integration

## Setup

### 1) Run Web Version Locally

```bash
git clone https://github.com/georgemikhael90/complete-local-fiancial-tracker.git
cd complete-local-fiancial-tracker
# Start any static server in this folder
```

Open the local server URL in your browser.

### 2) Build and Install iPhone Version

The iOS wrapper project is under:

- `ios/FinanceTrackerMirror`

Requirements:

- macOS + Xcode
- iPhone connected by cable (or trusted wireless debugging)
- Apple developer signing configured in Xcode

Install flow:

1. Open `ios/FinanceTrackerMirror/FinanceTrackerMirror.xcodeproj` in Xcode.
2. Select your iPhone device target.
3. Set your signing team in project settings.
4. Build and run.
5. On iPhone, if required: `Settings > General > VPN & Device Management` and trust your developer profile.

## Save / Import / Backup

Use the in-app file actions:

- Save Excel (Files)
- Import Excel (Files)
- Save Backup (Files)
- Load Backup (Files)
- Connect OneDrive
- Save to OneDrive
- Load from OneDrive

On iPhone Files picker, storage targets can include:

- iCloud Drive
- OneDrive (if enabled in Files app)
- On My iPhone (internal storage)

## Keep Phone and Laptop in Parallel

Use one of these approaches:

- Save and load from OneDrive for shared cloud files
- Save and load through Files/iCloud Drive for Apple ecosystem sync
- Export/import Excel backups when moving data snapshots

## How to Use

1. Create account(s) with opening balances.
2. Add income, expense, transfer, and recurring items.
3. For receipts/checks, use camera/upload and confirm extracted totals.
4. Assign entries to the proper category/account.
5. Review reports/charts and debt trackers.
6. Save regularly to your preferred storage location.

## Data and Privacy

- Your data stays under your control.
- Local export files are excluded from git tracking (`finance-data-*.json`).
- Keep cloud credentials private and do not commit secrets.

## Repository Structure

- `index.html` - app shell and UI
- `app.js` - main application logic
- `styles.css` - styling and responsive layout
- `manifest.json`, `service-worker.js` - PWA metadata/offline behavior
- `icons/` - app and UI icons
- `vendor/` - third-party client libraries

## Marketing Assets

- LinkedIn launch package:
  - `marketing/linkedin/LINKEDIN_POST_PACKAGE.md`
- Theme screenshots (laptop + iOS views):
  - `marketing/linkedin/screenshots/`
