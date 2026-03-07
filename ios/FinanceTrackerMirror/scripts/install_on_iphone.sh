#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
IOS_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
WORKSPACE_ROOT="$(cd "$IOS_DIR/../.." && pwd)"
PROJECT="$IOS_DIR/FinanceTrackerMirror.xcodeproj"
SCHEME="FinanceTrackerMirror"
DERIVED_DATA="$IOS_DIR/.derived-data-device"
APP_PATH="$DERIVED_DATA/Build/Products/Debug-iphoneos/FinanceTrackerMirror.app"
DEFAULT_BUNDLE_ID="com.george.FinanceTrackerMirror"
WEB_SOURCE="$WORKSPACE_ROOT"
WEB_MIRROR="$IOS_DIR/FinanceTrackerMirror/WebMirror"

WEB_FILES=(
  "index.html"
  "styles.css"
  "app.js"
  "manifest.json"
  "service-worker.js"
  "onedrive-callback.html"
)

WEB_DIRS=(
  "icons"
  "vendor"
)

usage() {
  cat <<'EOF'
Install FinanceTrackerMirror directly on an iPhone.

Usage:
  ./scripts/install_on_iphone.sh <TEAM_ID> <DEVICE_ID_OR_NAME> [BUNDLE_ID]
  ./scripts/install_on_iphone.sh <DEVICE_ID_OR_NAME> [BUNDLE_ID]

Arguments:
  TEAM_ID              Optional if already set in Xcode project signing.
                       Your Apple Development Team ID (10 chars).
  DEVICE_ID_OR_NAME    Device UDID (recommended) or device name.
  BUNDLE_ID            Optional bundle id override.
                       Default: com.george.FinanceTrackerMirror

Examples:
  ./scripts/install_on_iphone.sh ABCD123456 00008110-0012345678901234
  ./scripts/install_on_iphone.sh ABCD123456 "George's iPhone" com.george.fintracker
  ./scripts/install_on_iphone.sh 00008110-0012345678901234
EOF
}

if [[ "${1:-}" == "-h" || "${1:-}" == "--help" ]]; then
  usage
  exit 0
fi

TEAM_ID=""
DEVICE=""
BUNDLE_ID="$DEFAULT_BUNDLE_ID"

if [[ $# -lt 1 || $# -gt 3 ]]; then
  usage
  exit 1
fi

if [[ "$1" =~ ^[A-Za-z0-9]{10}$ ]]; then
  TEAM_ID="$1"
  DEVICE="${2:-}"
  BUNDLE_ID="${3:-$DEFAULT_BUNDLE_ID}"
else
  DEVICE="$1"
  BUNDLE_ID="${2:-$DEFAULT_BUNDLE_ID}"
fi

if [[ -z "$DEVICE" ]]; then
  usage
  exit 1
fi

if ! command -v xcodebuild >/dev/null 2>&1; then
  echo "xcodebuild not found. Install full Xcode."
  exit 1
fi

if ! command -v xcrun >/dev/null 2>&1; then
  echo "xcrun not found. Install full Xcode."
  exit 1
fi

if [[ ! -d "$PROJECT" ]]; then
  echo "Project not found: $PROJECT"
  exit 1
fi

if ! command -v rsync >/dev/null 2>&1; then
  echo "rsync not found. Install command line tools."
  exit 1
fi

DEVICES_OUTPUT="$(xcrun devicectl list devices 2>/dev/null || true)"
if [[ -z "$DEVICES_OUTPUT" || "$DEVICES_OUTPUT" == *"No devices found"* ]]; then
  echo "No connected iOS devices detected."
  echo "Connect your iPhone by cable, unlock it, trust this Mac, and enable Developer Mode."
  exit 1
fi

DESTINATION="name=$DEVICE"
if [[ "$DEVICE" =~ ^[A-Fa-f0-9-]{8,}$ ]]; then
  DESTINATION="id=$DEVICE"
fi

if [[ -z "$TEAM_ID" ]]; then
  TEAM_ID="$(
    xcodebuild -project "$PROJECT" -scheme "$SCHEME" -showBuildSettings 2>/dev/null \
      | awk -F'= ' '/DEVELOPMENT_TEAM =/{gsub(/ /, "", $2); if ($2 != "") { print $2; exit }}'
  )"
fi

if [[ -z "$TEAM_ID" ]]; then
  echo "No Apple Team ID found."
  echo "Fix:"
  echo "  1) Open Xcode > Settings > Accounts and sign in with your Apple ID."
  echo "  2) Open this project target Signing & Capabilities and set Team (Automatic)."
  echo "  3) Re-run this script."
  exit 1
fi

echo "Syncing web app into iOS WebMirror..."
for file in "${WEB_FILES[@]}"; do
  if [[ ! -f "$WEB_SOURCE/$file" ]]; then
    echo "Missing source web file: $WEB_SOURCE/$file"
    exit 1
  fi
  cp "$WEB_SOURCE/$file" "$WEB_MIRROR/$file"
done
for dir in "${WEB_DIRS[@]}"; do
  if [[ ! -d "$WEB_SOURCE/$dir" ]]; then
    echo "Missing source web directory: $WEB_SOURCE/$dir"
    exit 1
  fi
  mkdir -p "$WEB_MIRROR/$dir"
  rsync -a --delete "$WEB_SOURCE/$dir/" "$WEB_MIRROR/$dir/"
done

# OneDrive/Finder metadata can break iOS code signing.
# Remove extended attributes from bundled web assets after sync.
if command -v xattr >/dev/null 2>&1; then
  xattr -cr "$IOS_DIR/FinanceTrackerMirror" || true
fi

echo "Using Team ID: $TEAM_ID"
echo "Cleaning previous device build artifacts..."
rm -rf "$DERIVED_DATA"

echo "Building signed iPhone app..."
xcodebuild \
  -project "$PROJECT" \
  -scheme "$SCHEME" \
  -configuration Debug \
  -destination "$DESTINATION" \
  -derivedDataPath "$DERIVED_DATA" \
  DEVELOPMENT_TEAM="$TEAM_ID" \
  PRODUCT_BUNDLE_IDENTIFIER="$BUNDLE_ID" \
  CODE_SIGN_STYLE=Automatic \
  -allowProvisioningUpdates \
  -allowProvisioningDeviceRegistration \
  build

if [[ ! -d "$APP_PATH" ]]; then
  echo "Build succeeded but app was not found at:"
  echo "  $APP_PATH"
  exit 1
fi

echo "Removing old app if installed (clean install)..."
xcrun devicectl device uninstall app --device "$DEVICE" "$BUNDLE_ID" >/dev/null 2>&1 || true

echo "Installing app on device..."
xcrun devicectl device install app --device "$DEVICE" "$APP_PATH"

echo "Launching app..."
xcrun devicectl device process launch --device "$DEVICE" "$BUNDLE_ID" --terminate-existing || true

echo
echo "Installed and launched:"
echo "  Bundle ID: $BUNDLE_ID"
echo "  App Path:  $APP_PATH"
