# Personal AI Assistant Platform (SaaS Demo)

A modern SaaS-style Next.js App Router application for building and testing personal AI assistants.

## Stack
- Next.js (App Router)
- Tailwind CSS
- lucide-react icons
- framer-motion animations
- JSON DB + localStorage demo state

## Core Modules
- Dummy auth with protected routes
- Dashboard metrics (agents, connected tools, conversations, active provider)
- Agent Studio (two-column config + live test chat)
- Tools & Integrations with popup connect simulation
- Multi-LLM Settings (OpenAI, OpenRouter, Ollama, Azure OpenAI, Mock AI)
- Activity logs and settings pages

## Demo Mode (works with no API keys)
- Tool connections are simulated in popup dialogs
- LLM can run in **Mock AI** mode
- Main UX state is persisted in localStorage

## Dummy Login
- Email: `admin@example.com`
- Password: `admin123`

## Routes
- `/dashboard`
- `/agents`
- `/agent-studio`
- `/tools`
- `/llm-settings`
- `/reports`
- `/activity-logs`
- `/settings`

## Setup
```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000

## Notes
- OpenAI/OpenRouter/Ollama calls are client-side demo integrations for MVP simulation.
- For production, move provider calls to secure server routes.
