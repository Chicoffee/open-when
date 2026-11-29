# Open When

**Anonymous letters for the moments you need them.**

Open When is a small website where people leave anonymous letters for strangers going through a particular moment, like *"Open when you're feeling overwhelmed"* or *"Open when you miss someone."* Visitors browse the letters, open the one that fits how they feel, and read it.

The idea is simple: a few kind words, written by someone you'll never meet, can arrive at exactly the right time.

> **Live site:** _coming soon_

---

## How it works

1. **Write a letter.** Finish the sentence "Open when…", write a message, and optionally add a sender name or alias. Preview it, then publish.
2. **Browse letters.** Search by keyword or tap a suggestion like *sad* or *lonely*. New letters load as you scroll.
3. **Open one.** Each letter has its own page with the message, the sender, the date, and a count of how many people needed it.
4. **Say "I needed this."** One tap lets the writer's words land, without likes, followers, or comments.

## Features

- Anonymous letters with free-text "Open when…" titles
- Optional sender name (defaults to "Anonymous")
- Search and suggestion chips on the Browse page
- Infinite scroll
- Individual letter pages with shareable links
- "I needed this" reactions
- Report button, with automatic hiding after repeated reports
- Preview before publishing
- Responsive layout for desktop and mobile

**Intentionally left out:** accounts, profiles, private messages, followers, comments, and image uploads. Open When stays anonymous and low-pressure.

## Tech stack

| Area | Tools |
|---|---|
| Frontend | React, Vite, TypeScript |
| Styling | Tailwind CSS |
| Routing | React Router |
| Icons | Lucide React |
| Fonts | Iosevka Charon, Indie Flower, Istok Web (via Fontsource) |
| Backend | Supabase (PostgreSQL, Row Level Security) |
| Hosting | Vercel (planned) |

## Getting started

### 1. Clone and install

```bash
git clone https://github.com/your-username/open-when.git
cd open-when
npm install
```

### 2. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** and run the contents of [`supabase/schema.sql`](supabase/schema.sql). This creates the tables, security rules, and functions.
3. Copy your **Project URL** and **anon/publishable key** from the project settings.

### 3. Add environment variables

Create a `.env.local` file in the project root:

```bash
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-or-publishable-key
```

Use only the base project URL, with nothing after `.supabase.co`. Never put a `service_role` or secret key in this file.

### 4. Run it

```bash
npm run dev
```

Then open `http://localhost:5173`.

## Project structure

```
open-when/
├── supabase/
│   └── schema.sql        # tables, security policies, functions
└── src/
    ├── components/       # Navbar, Footer, Layout
    ├── pages/            # Hero, Browse, Write, Letter, About, Support
    ├── lib/              # Supabase client and data functions
    ├── types.ts          # shared TypeScript types
    ├── App.tsx           # routes
    └── main.tsx          # app entry
```

## Database and safety

- **Row Level Security** is on for every table. Visitors can read published letters, post letters, and file reports, but they cannot edit or delete anything.
- **Reactions** go through a database function, so letters can't be changed directly.
- **Moderation:** a letter with three or more open reports is hidden automatically until it's reviewed in the Supabase dashboard.
- **Reports** include a "self-harm or crisis" option so those letters can be reviewed first.

## Roadmap

- [x] Database schema and security rules
- [x] Data layer (fetch, create, react, report)
- [x] Layout, navbar, and footer
- [x] Hero page
- [ ] Browse page with search and infinite scroll
- [ ] Write page with preview
- [ ] Letter page with "I needed this" and Report
- [ ] About and Support pages
- [ ] Rate limiting for posting
- [ ] Deploy to Vercel

## Author

Made by [your name](https://github.com/your-username).

If Open When helped you, share it with someone who might need it, or leave a letter of your own.