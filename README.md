# Chatvas

> Infinite canvas for managing Claude conversations as visual nodes

<p align="center">
  <img src="docs/images/hero-screenshot.png" alt="Chatvas" width="800" />
</p>

**Chatvas** is a free, open-source desktop app that lets you branch, explore, and visualize your Claude conversations on an infinite canvas. Open multiple Claude chats as nodes, connect them visually, and see your entire thought process at a glance.

## Features

- **Infinite Canvas** — Pan, zoom, and navigate freely. No boundaries.
- **Multiple Conversations** — Open as many Claude chat nodes as you need, side by side.
- **Auto Branching** — New windows from Claude automatically become connected nodes on the canvas.
- **Real Claude Inside** — Each node embeds a full Claude session with your own account.
- **Visual Connections** — Animated edges show relationships between parent and branched conversations.
- **5 Themes** — Midnight, Nord, Rosé Pine, Solarized Dark, and Light.
- **Cross Platform** — Runs natively on Windows, macOS, and Linux.

## Download

| Platform | Format | Link |
|----------|--------|------|
| Windows  | `.exe` installer | [Latest Release](https://github.com/kaleab-ayenew/chatvas/releases/latest) |
| macOS    | `.dmg` (Intel + Apple Silicon) | [Latest Release](https://github.com/kaleab-ayenew/chatvas/releases/latest) |
| Linux    | `.AppImage` / `.deb` | [Latest Release](https://github.com/kaleab-ayenew/chatvas/releases/latest) |

Or visit the [Releases page](https://github.com/kaleab-ayenew/chatvas/releases) for all versions.

## Development

### Prerequisites

- [Node.js](https://nodejs.org/) 20+
- npm

### Setup

```bash
# Clone the repo
git clone https://github.com/kaleab-ayenew/chatvas.git
cd chat-nodes-canvas

# Install dependencies
npm install

# Start in development mode
npm run dev
```

### Build

```bash
# Build for production
npm run build

# Package for your platform
npm run dist

# Package for a specific platform
npm run dist:win
npm run dist:mac
npm run dist:linux
```

## Tech Stack

- [Electron](https://www.electronjs.org/) — Desktop app framework
- [React](https://react.dev/) — UI library
- [React Flow](https://reactflow.dev/) — Node-based canvas
- [electron-vite](https://electron-vite.org/) — Build tool
- [electron-builder](https://www.electron.build/) — Packaging & distribution

## How It Works

1. The app creates a main Electron window with a React + React Flow canvas.
2. Each node contains a `<webview>` tag pointing to `claude.ai`.
3. When a webview tries to open a new window, the app intercepts it and creates a new node on the canvas instead, connected to the source node with an animated edge.
4. Webview-to-node mapping is maintained so branches always connect to the correct parent.

## Analytics Setup (App + Website)

Chatvas includes built-in analytics event tracking using PostHog's capture API.

### 1) App analytics (Electron renderer)

Create a `.env` file in the project root:

```bash
VITE_POSTHOG_KEY=phc_your_project_key
VITE_POSTHOG_HOST=https://us.i.posthog.com
```

Tracked app events include:

- `app_opened`
- `node_created`
- `branch_requested`
- `branch_created`
- `node_closed`
- `theme_changed`
- `webview_navigated`

### 2) Website analytics (`docs/index.html`)

In `docs/index.html`, set:

```html
<script>
  window.CHATVAS_ANALYTICS = {
    posthogKey: 'phc_your_project_key',
    posthogHost: 'https://us.i.posthog.com'
  };
</script>
```

Tracked website events include:

- `website_page_view`
- `website_download_clicked` (with `platform`)
- `website_outbound_click`

### 3) Download counts

Use GitHub release asset download counts as your source of truth for installer downloads:

- [Latest release downloads](https://github.com/kaleab-ayenew/chatvas/releases/latest)
- [All releases](https://github.com/kaleab-ayenew/chatvas/releases)

## Creating a Release

Releases are automated via GitHub Actions. To create a new release:

```bash
# Tag the version
git tag v1.0.0

# Push the tag
git push origin v1.0.0
```

This triggers the CI pipeline which builds for Windows, macOS, and Linux, then creates a GitHub Release with all the artifacts.

## License

[MIT](LICENSE)
