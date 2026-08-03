---
title: "Aegis"
description: "Desktop music aggregator for listening to music from different platforms"
color: "#22c55e"
background: "radial-gradient(100% 100% at 0% 100%, #16653466 0%, transparent 100%), radial-gradient(100% 100% at 100% 0, #14532d66 0%, transparent 100%), var(--bg-quaternary)"
icon: "🎵"
logo: "/projects/aegis/icon.png"
backgroundImage: "/projects/aegis/egida.png"
backgroundOpacity: "opaque"
featured: true
slug: "aegis"
type: "desktop-app"
stage: "in-progress"
technologies:
  [
    "tauri",
    "react",
    "typescript",
    "rust",
    "tailwindcss",
    "zustand",
    "vite",
  ]
demo: ""
date: 2026-07-01
linksTop: []
gallery: []
---

# Aegis: Music Aggregator for PC

**Version:** v0.1.0 (beta)

Aegis is a desktop application for listening to music from different platforms in one place. Built on Tauri + React + TypeScript with a Rust backend. Allows searching and playing tracks simultaneously from multiple sources: SoundCloud, Spotify, YouTube Music, Yandex Music, and VK.

## Features

### Search & Playback

- **Cross-platform search** — unified search across SoundCloud, Spotify, YouTube Music, Yandex Music, and VK
- **Unified player** — track queue, shuffle, repeat modes (none/one/all), volume control
- **Album art display** — cover images from all sources in a unified interface
- **Track navigation** — next/previous with queue persistence

### Lyrics

- **Synced lyrics** — timestamped lyrics display (LRC format)
- **Unsynced lyrics** — lyrics loading via Genius API
- **Current line highlighting** — synchronized with playback position

### Playlists & Library

- **Playlist creation** — custom track collections
- **Playlist import** — import from SoundCloud, YouTube, Yandex Music via URL
- **Favorites** — save tracks to favorites
- **Persistence** — library saves locally

### Integrations

- **Discord Rich Presence** — displays current track, playback status, and cover art
- **VK Music** — WebView-based authorization with HttpOnly cookie (remixsid) support
- **5 source providers** — unified API across all providers

### Statistics

- **Play history** — per-track play count tracking
- **Artist statistics** — per-artist play count
- **Total listening time** — cumulative listening time tracking

### Settings & Customization

- **Equalizer** — built-in equalizer with adjustable frequencies
- **Visual themes** — UI customization
- **Interface language** — Russian and English support
- **Offline cache** — cover art and lyrics caching
- **Keyboard shortcuts** — keyboard-controlled playback
- **Auto-updates** — built-in update mechanism via Tauri updater

## Technology Stack

| Layer | Technology |
|---|---|
| Desktop Shell | Tauri 1.x (Rust) |
| UI Framework | React 18 with TypeScript |
| State Management | Zustand |
| Styling | Tailwind CSS |
| Build Tool | Vite |
| HTTP Client | reqwest (Rust) |
| Discord RPC | discord-rich-presence (Rust) |
| VK Auth | WebView + on_navigation proxy |
| Lyrics Parsing | Genius API, LRC |

## Architecture

The app is built on the Tauri architecture with a Rust backend and React/TypeScript frontend. The backend handles search and streaming via the reqwest HTTP client, configuration management, Discord RPC, and VK authorization through a WebView proxy. The frontend uses Zustand for player state, library, and UI management.

VK authorization is implemented via a WebView proxy: a browser window opens for user login, then the HttpOnly cookie (remixsid) is automatically sent with fetch requests from the WebView context, solving the problem of HttpOnly cookies being inaccessible from JavaScript.
