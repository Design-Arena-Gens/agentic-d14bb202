# Nebula Chat – Minimalist Discord Clone

Nebula Chat is a sleek, Discord-inspired collaboration environment built with Next.js 14, the App Router, and Tailwind CSS. It focuses on fast navigation, responsive layouts, and thoughtful micro-interactions that mirror the essentials of a modern realtime hub without external dependencies.

## ✨ Features

- Server rail with animated state indicators and quick actions
- Channel browser with sections, live state chips, and contextual controls
- Rich message timeline with day dividers, roles, presence badges, and reactions tray
- Composer with keyboard shortcuts, emoji/attachment affordances, and enter-to-send logic
- Adaptive member roster grouped by presence with dynamic status chips
- Voice link widget and profile dock styled after contemporary Discord surfaces

## 🚀 Getting Started

First, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to explore the interface. Edits to the UI refresh instantly thanks to Next.js Fast Refresh.

## 🧱 Project Structure

```
src/
 └─ app/
     ├─ layout.tsx      # Global shell, font setup, metadata
     ├─ globals.css     # Tailwind reset + deep space theme tokens
     └─ page.tsx        # Discord-like experience with local state
```

## 🛠️ Scripts

- `npm run dev` – start the dev server
- `npm run build` – create a production build
- `npm run start` – run the production server
- `npm run lint` – lint the project with ESLint

## 📦 Tech Stack

- [Next.js 14 App Router](https://nextjs.org)
- [React 18](https://react.dev)
- [Tailwind CSS v4 (preview)](https://tailwindcss.com)
- [lucide-react](https://lucide.dev) for lightweight iconography

## 📄 License

This project is distributed under the MIT License. Feel free to remix, extend, and deploy.
