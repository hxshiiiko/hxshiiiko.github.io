---
title: "Aura Anime"
description: "Desktop anime streaming client with AI upscaling and custom themes"
color: "#e35454"
background: "radial-gradient(100% 100% at 0% 100%, #991b1b66 0%, transparent 100%), radial-gradient(100% 100% at 100% 0, #450a0a66 0%, transparent 100%), var(--bg-quaternary)"
icon: "🎥"
logo: "/projects/aura-anime/screenshot.png"
backgroundImage: "/projects/aura-anime/home.png"
backgroundOpacity: "opaque"
featured: true
slug: "aura-anime"
type: "desktop-app"
stage: "in-progress"
technologies:
  [
    "electron",
    "svelte",
    "typescript",
    "vite",
    "scss",
    "hls.js",
    "webgpu",
    "discord-rpc",
    "lottie",
  ]
demo: ""
date: 2026-06-01
gallery:
  [
    "/projects/aura-anime/screenshot.png",
    "/projects/aura-anime/home.png",
  ]
linksTop: []
---

# Aura Anime: Desktop Client for Anime Streaming

**Version:** v0.1.43 (beta)

Aura Anime is a desktop application for watching anime, built on Electron (v42) + Svelte 5 + TypeScript 6 + Vite 8. It works with the Anixart platform API, providing a full-featured client with a custom SPA architecture (hash-based routing), multi-window system, built-in HLS player, WebGPU AI upscaling, and an extensive customization system.

## Features

### Content & Navigation

- **Home** — anime feed: Latest, Ongoing, Announcements, Completed, Movies
- **Release page** — description, rating, genres, screenshots, threaded comments, related titles
- **Bookmarks** — personal lists: Watching, Planned, Completed, On Hold, Dropped
- **Profile** — statistics, activity dynamics, friends, anime list (own and others'), ratings
- **Search** — across releases, profiles, and collections with query history
- **Collections** — thematic curated selections, weekly collections, custom collection editor
- **Schedule** — sidebar panel with ongoing release schedule
- **Notifications** — all account notifications in one center
- **Downloads** — episode downloading for offline viewing with download manager

### Video Player

- HLS streaming via **hls.js**
- Multiple source providers: Kodik, Sibnet, Collaps, Anilibria and others
- In-player voiceover and episode selection
- Auto-advance to next episode with alternative voiceover fallback
- Fullscreen and Picture-in-Picture modes
- **Separate player window** — watch video over other windows

### Anime4K Upscaling

- Real-time quality enhancement via **WebGPU**
- 20 presets: Mode A/B/C and combinations
- GPU availability check before enabling
- **Dedicated comparison tool** for before/after preview with preset tuning

### Co-watching (BETA)

- Real-time synchronized viewing with other users
- WebSocket + WebRTC (via lobby server)
- Episode change voting system
- Discord invite integration
- Shows who's currently watching

### Discord Rich Presence

- Shows current status: home, search, watching anime, profile, etc.
- Release cover art or profile avatar in the card
- Episode viewing progress
- Lobby integration: party size, join secret
- Per-page visibility settings

### Custom Themes

- Built-in themes: **Auto** (follows system), **Dark**, **Light**, **AMOLED**
- Theme editor: 8 color variables + font picker with 50+ options
- Real-time live preview
- **Theme sharing** via seed string (color + font encoding)
- Save, edit, and delete user themes

## Technology Stack

| Layer | Technology |
|---|---|
| Desktop Shell | Electron 42 |
| UI Framework | Svelte 5 (runes: $state, $derived, $effect) |
| Language | TypeScript 6 |
| Build Tool | Vite 8 (multi-entry: index, player, theme-editor, upscale-tool, overview-video-editor) |
| Styling | SCSS (sass modern-compiler) with CSS custom properties |
| Video | hls.js |
| AI Upscaling | anime4k-webgpu (WebGPU compute shaders) |
| Discord RPC | @xhayper/discord-rpc |
| Animations | lottie-web |
| API Client | anixapi — TypeScript wrapper for Anixart API |
| Icons | lucide, flag-icons |
| Utilities | ffmpeg-static |
| Packaging | electron-builder (Windows .exe, Linux .deb/.pacman/.AppImage) |

## Architecture

The app uses **hash-based SPA routing** with a custom client-side navigation system. State is managed through Svelte stores and runes. The application supports **multiple windows**: the main layout window, a separate player window (player.html), theme editor (theme-editor.html), upscaling tool (upscale-tool.html), and overview video editor (overview-video-editor.html). IPC communication between windows is handled via Electron contextBridge.

The theme system is built on CSS custom properties dynamically overridden through JavaScript. Auto-detection of the system theme is supported via `prefers-color-scheme`.
