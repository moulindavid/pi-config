# damou-pi-config

Personal Pi configuration package.

## Included

### Extensions

- `bash-guard` — prompts before risky shell commands and blocks catastrophic commands in non-interactive mode.
- `custom-header` — replaces the startup header with a compact Pi logo.
- `prompt-snippets` — toggle reusable prompt rules with `/snippets` or `alt+s`.
- `web-fetch` — fetch a URL and convert useful page/PDF content to Markdown.

### Skills

- `pdf-reader` — scripts and instructions for reading PDFs.
- `youtube-transcript` — fetch YouTube captions via `yt-dlp`.

## Skipped from the reference config for now

- `browser` + `web-debug` — useful, but heavier because it needs Playwright/Chromium.
- `web-search` — needs Google API credentials.
- `analyze-sessions` — specific to mining old Pi sessions.
- deprecated extensions/skills.

We can add any of these later.

## Install on this machine

```bash
npm install
pi install .
```

Then restart Pi or run `/reload`.

## Optional setup

PDF skill:

```bash
npm run setup:pdf
```

YouTube transcript skill on CachyOS/Arch:

```bash
sudo pacman -S yt-dlp ffmpeg
```

## Reinstall on a new machine

```bash
git clone git@github.com:YOUR_USERNAME/pi-config.git ~/pi-config
cd ~/pi-config
npm install
pi install .
# optional
npm run setup:pdf
```
