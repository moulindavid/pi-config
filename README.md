# damou-pi-config

Personal Pi configuration package.

## Included

### Extensions

- `bash-guard` — prompts before risky shell commands and blocks catastrophic commands in non-interactive mode.
- `custom-header` — replaces the startup header with a compact Pi logo.
- `pi-interactive-subagents` — spawn async subagents in tmux panes with `subagent`, `subagent_message`, and `/subagent`.
- `prompt-snippets` — toggle reusable prompt rules with `/snippets` or `alt+s`.
- `web-fetch` — fetch a URL and convert useful page/PDF content to Markdown.

### Skills

- `pdf-reader` — scripts and instructions for reading PDFs.
- `youtube-transcript` — fetch YouTube captions via `yt-dlp`.

### Themes

- `damou` — custom dark cyan/blue/violet theme.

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

Select the theme with `/settings`, or run once with:

```bash
pi --use-theme damou
```

## Optional setup

PDF skill:

```bash
npm run setup:pdf
```

YouTube transcript skill on CachyOS/Arch:

```bash
sudo pacman -S yt-dlp ffmpeg
```

Interactive subagents require tmux and should be launched inside a tmux session:

```bash
sudo pacman -S tmux
# then start Pi inside tmux
tmux new -A -s pi 'pi'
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
