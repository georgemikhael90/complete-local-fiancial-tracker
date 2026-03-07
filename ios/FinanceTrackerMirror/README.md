# FinanceTrackerMirror (iOS)

Native iOS wrapper app for your Personal Financial Tracker.

## What this app does

- Runs your tracker inside a native iPhone app shell.
- Includes in-app navigation (back, forward, refresh, home).
- Bundles the full tracker locally (`WebMirror`) so it works without a hosted URL.
- Supports iOS Files-based import/export (iCloud Drive, OneDrive provider, On My iPhone).

## Install On iPhone (fast path)

1. Connect iPhone to Mac with a cable (first install only).
2. On iPhone: unlock, tap **Trust This Computer**, and enable **Developer Mode** if prompted.
3. Open Terminal in this folder and list devices:
   - `./scripts/list_ios_devices.sh`
4. Install the app:
   - `./scripts/install_on_iphone.sh <DEVICE_UDID_OR_NAME>`
   - Or with explicit Team ID: `./scripts/install_on_iphone.sh <TEAM_ID> <DEVICE_UDID_OR_NAME>`
   - Example: `./scripts/install_on_iphone.sh ABCD123456 00008110-0012345678901234`

### Arguments

- `TEAM_ID`: optional if your Team is already set in project signing.
- `TEAM_ID` location: Xcode > Settings > Accounts.
- `DEVICE_UDID_OR_NAME`: device UDID (recommended) or iPhone name.
- Optional 3rd argument: bundle ID override.

## Do you need to connect phone to laptop?

- **Yes, for first direct install** via Xcode/developer signing, connect once by cable.
- After first trusted install, you can enable wireless debugging in Xcode and install over Wi-Fi on the same network.
- If you distribute through TestFlight, cable is not required for end-user installs.

## Manual Xcode install (alternative)

1. Open `ios/FinanceTrackerMirror/FinanceTrackerMirror.xcodeproj`.
2. Select target `FinanceTrackerMirror`.
3. Signing & Capabilities:
   - Set your Team.
   - Keep signing as Automatic.
4. Select your iPhone and press Run.

## Scripts

- `scripts/list_ios_devices.sh`: shows connected physical iPhones/iPads.
- `scripts/install_on_iphone.sh`: builds, installs, and launches on your iPhone.
