#!/usr/bin/env bash
set -euo pipefail

if ! command -v xcrun >/dev/null 2>&1; then
  echo "xcrun was not found. Install full Xcode first."
  exit 1
fi

echo "Connected physical iOS devices:"
echo

devices_output="$(xcrun xctrace list devices 2>/dev/null || true)"
if [[ -z "$devices_output" ]]; then
  echo "No devices detected."
  exit 1
fi

physical_lines="$(
  printf '%s\n' "$devices_output" \
    | awk '
      /^== Devices ==/ { in_devices = 1; next }
      /^== Simulators ==/ { in_devices = 0; next }
      in_devices == 1 { print }
    ' \
    | grep -vE '^\s*$' \
    | grep -v 'Mac' \
    || true
)"

if [[ -z "$physical_lines" ]]; then
  echo "No iPhone/iPad detected."
  echo "Connect iPhone by cable, unlock it, tap Trust, and enable Developer Mode."
  exit 1
fi

printf '%s\n' "$physical_lines"
