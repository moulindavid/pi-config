#!/usr/bin/env bash
set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

cd "$REPO_DIR"

if ! command -v pi >/dev/null 2>&1; then
  echo "pi is not installed. Install it first:"
  echo "  curl -fsSL https://pi.dev/install.sh | sh"
  exit 1
fi

npm install
pi install "$REPO_DIR"

echo "Installed Pi package from $REPO_DIR"
echo "Restart Pi or run /reload in an existing Pi session."

echo
echo "Optional next steps:"
echo "  npm run setup:pdf      # enable the PDF skill helper scripts"
echo "  sudo pacman -S yt-dlp ffmpeg  # enable the YouTube transcript skill on CachyOS/Arch"
echo "  sudo pacman -S tmux            # required for interactive subagents"
echo "  tmux new -A -s pi 'pi'         # run Pi inside tmux for subagents"
