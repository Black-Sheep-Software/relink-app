#!/bin/sh
# ReLink: one-line fresh-Pi install.
#
#   curl -fsSL https://www.relink-app.co.uk/get-relink.sh | sudo sh
#
# Downloads the fresh-Pi installer bundle attached to the latest GitHub
# release, checks it against the manifest inside it, then runs the real
# installer (install-fresh-pi.sh) from it. This script and the bundle it
# fetches are not protected by the signed update manifest the way the Pi
# source release is - same trust level the Windows/Linux setup downloads
# already have, not the Ed25519-verified update path. Read this script
# before piping it to a shell, the same as any other "curl | sh" installer.
set -eu
[ "$(id -u)" = 0 ] || { echo 'Run as administrator (sudo)' >&2; exit 1; }
for tool in curl tar sha256sum python3; do
  command -v "$tool" >/dev/null 2>&1 || { echo "Missing required tool: $tool" >&2; exit 1; }
done

REPO=Black-Sheep-Software/relink-app
WORK=$(mktemp -d /tmp/relink-install-XXXXXX)
trap 'rm -rf "$WORK"' EXIT

echo '== finding the latest ReLink release =='
RELEASE_JSON=''
for attempt in 1 2 3; do
  RELEASE_JSON=$(curl -fsSL --max-time 30 -H 'Accept: application/vnd.github+json' \
    "https://api.github.com/repos/$REPO/releases/latest") && break
  sleep 2
done
[ -n "$RELEASE_JSON" ] || { echo 'Could not reach GitHub to find the latest release' >&2; exit 1; }
BUNDLE_URL=$(printf '%s' "$RELEASE_JSON" | python3 -c '
import json, sys
data = json.load(sys.stdin)
for asset in data.get("assets", []):
    name = asset.get("name", "")
    if isinstance(name, str) and name.startswith("ReLink-Pi-Installer-"):
        print(asset["url"])
        break
')
[ -n "$BUNDLE_URL" ] || { echo 'Could not find the Pi installer bundle in the latest release' >&2; exit 1; }

echo '== downloading the installer bundle =='
fetched=0
for attempt in 1 2 3; do
  if curl -fsSL --max-time 60 -H 'Accept: application/octet-stream' -o "$WORK/bundle.tar.gz" "$BUNDLE_URL"; then
    fetched=1
    break
  fi
  sleep 2
done
[ "$fetched" = 1 ] || { echo 'Could not download the installer bundle' >&2; exit 1; }

mkdir "$WORK/bundle"
tar -xzf "$WORK/bundle.tar.gz" -C "$WORK/bundle"
(cd "$WORK/bundle" && sha256sum -c SHA256SUMS >/dev/null) \
  || { echo 'Installer bundle failed its integrity check' >&2; exit 1; }

echo '== running the real installer =='
sh "$WORK/bundle/install-fresh-pi.sh" "$WORK/bundle"
