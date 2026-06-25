# Sixth Sense Skills

Public handover repository for reusable OpenClaw / Claude-style skills used across Sixth Sense projects.

## Contents

### `skills/`
Core custom skills from the Sixth Sense workspace:

- `higgsfield-generate` — image/video generation workflow for Higgsfield AI models and Marketing Studio.
- `ios-capacitor` — iOS / Capacitor / WKWebView development, validation, App Store and TestFlight workflow guidance.
- `sezn-carousel-builder` — SEZN-branded social carousel generation workflow and supporting scripts.

### `project-skills/`
Project-local skills worth preserving for handover:

- `loomapro-web/*` — Next.js, Supabase RLS/server-actions, and Material SVG icon workflow skills from LoomaPro work.
- `sezn-ios/skill-creator` — local skill authoring/packaging helper skill.

## How Joe's bot should use these

1. Clone this repo into the new bot workspace.
2. Copy desired folders into the bot's skills directory, e.g. `~/.openclaw/workspace/skills/<skill-name>/`.
3. Restart/reload the bot if required by its runtime.
4. Keep credentials in environment/config only. Do **not** commit API keys or `.env` files into this repo.

## Security note

This repository intentionally excludes `node_modules`, `.env` files, local caches, and workspace memory. Skills should describe workflows, not contain live credentials.
