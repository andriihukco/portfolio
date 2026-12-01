# Technical Specification — Curated News & Social Aggregator Platform

**Based on:** 01-PRD.md
**Status:** Draft v1

---

## 1. Architecture Overview

```
┌─────────────────┐      ┌──────────────────┐      ┌─────────────────┐
│   Next.js App    │─────▶│  API Layer (RSC/  │─────▶│   PostgreSQL     │
│  (App Router)     │      │  Route Handlers)  │      │   (Neon/Supabase)│
└─────────────────┘      └──────────────────┘      └─────────────────┘
        │                          │
        │                          ▼
        │                 ┌──────────────────┐
        │                 │  Ingestion Jobs   │
        │                 │  (cron / queue)   │
        │                 └──────────────────┘
        │                          │
        ▼                          ▼
┌─────────────────┐      ┌──────────────────┐
│  shadcn/ui +     │      │ Source Adapters:  │
│  Tailwind         │      │ FB / Threads /    │
└─────────────────┘      │ Telegram          │
                          └──────────────────┘
```

**Stack**
- **Framework:** Next.js 15 (App Router, React Server Components for feed/read paths; client components only where interactivity is required — editor, admin dashboard, filters).
- **UI:** shadcn/ui + Tailwind CSS. No other component libraries.
- **DB:** PostgreSQL (Neon/Supabase), Drizzle ORM (typed, lightweight, migration-friendly).
- **Auth:** Auth.js (NextAuth) — credentials or magic-link, single `admin` role gate via middleware.
- **Editor:** Tiptap (headless, ProseMirror-based) with a custom Notion-style block toolkit — matches shadcn styling directly, avoids embedding a second design system (ruled out Notion-clone libs like `novel` because they ship their own UI).
- **Charts:** Recharts (pairs cleanly with shadcn chart primitives).
- **Ingestion:** Serverless cron (Vercel Cron / node-cron) hitting per-source adapters; queue via a simple Postgres `ingestion_jobs` table (no need for Redis/BullMQ at this scale).
- **Analytics collection:** lightweight first-party event table + edge middleware pageview ping (no third-party analytics dependency for the core "global stats" requirement; GA/Plausible optional later).

## 2. Data Model

```sql
-- Users (admin only in v1, but table supports future multi-role)
users (
  id uuid pk,
  email text unique,
  password_hash text,
  role text default 'admin',
  created_at timestamptz
)

-- Categories
categories (
  id uuid pk,
  name text,
  slug text unique,
  color text,        -- hex, used for pill styling
  icon text,          -- lucide icon name
  sort_order int,
  created_at timestamptz
)

-- Articles (original content, Notion-style editor output)
articles (
  id uuid pk,
  title text,
  slug text unique,
  cover_image_url text,
  content jsonb,       -- Tiptap/ProseMirror JSON document
  excerpt text,
  category_id uuid fk -> categories,
  status text,         -- draft | scheduled | published
  published_at timestamptz,
  author_id uuid fk -> users,
  view_count int default 0,
  created_at timestamptz,
  updated_at timestamptz
)

-- Aggregated external posts
external_posts (
  id uuid pk,
  source text,          -- 'facebook' | 'threads' | 'telegram'
  source_url text,
  source_author text,
  source_avatar_url text,
  raw_content text,      -- normalized text extract
  media jsonb,            -- array of {type, url}
  posted_at timestamptz,  -- original post time
  category_id uuid fk -> categories,
  trending_boost boolean default false,
  status text,             -- draft | published
  view_count int default 0,
  ingested_at timestamptz,
  created_at timestamptz
)

-- Unified feed view (materialized or query-time UNION)
-- feed_items = articles(published) UNION external_posts(published)
-- exposes: id, type, title/excerpt, category, published_at, view_count

-- Analytics events
page_views (
  id bigserial pk,
  path text,
  content_type text,     -- 'article' | 'external_post' | 'home' | 'category'
  content_id uuid nullable,
  session_id text,        -- anonymous, cookie-based, no PII
  referrer text,
  created_at timestamptz
)

-- Ingestion job tracking
ingestion_jobs (
  id uuid pk,
  source text,
  status text,           -- pending | success | failed
  payload jsonb,
  error text,
  run_at timestamptz
)
```

**Indexing notes:** composite index on `(status, published_at desc)` for both `articles` and `external_posts` (feed queries); index on `category_id`; index on `page_views(content_id, created_at)` for trending velocity calc.

## 3. Trending Algorithm (v1)

Simple, explainable, no ML dependency:

```
trending_score = views_last_6h * 3 + views_last_24h * 1 - hours_since_publish * 0.5
```

- Computed via a scheduled query (every 15 min) into a `trending_cache` table (id, score, rank) — feed reads from cache, not live aggregation, to keep the home page fast.
- Fallback: if total site traffic in the last 24h is below a configurable threshold, sort trending sidebar by recency instead (per PRD Risk #2).
- `trending_boost` flag on `external_posts` adds a flat score bonus for admin-curated "this matters" picks.

## 4. Social Ingestion — Adapter Pattern

Each source implements a common interface so a broken/changed API is isolated:

```ts
interface SourceAdapter {
  source: 'facebook' | 'threads' | 'telegram';
  fetchPost(url: string): Promise<NormalizedPost>;
}

interface NormalizedPost {
  sourceAuthor: string;
  sourceAvatarUrl?: string;
  rawContent: string;
  media: { type: 'image' | 'video'; url: string }[];
  postedAt: Date;
}
```

- **Telegram adapter:** Telegram Bot API (`getChat`, `getMessage` via bot added to channel) as primary; public channel HTML scrape as fallback for channels without bot access — flagged in admin UI as "unverified source" when scraped.
- **Facebook adapter:** Graph API oEmbed endpoint (requires app review for public content oEmbed) — admin pastes URL, adapter resolves oEmbed payload, normalizes.
- **Threads adapter:** Threads oEmbed API (Meta's public embed endpoint) — same pattern as Facebook.
- **Manual fallback:** if oEmbed/API fails, admin can manually paste text + upload media as a manual `external_post` entry — this keeps admin unblocked regardless of API flakiness (directly mitigates PRD Risk #1).

Admin flow: paste URL → `POST /api/admin/external-posts/preview` → adapter resolves → admin sees preview card in the editor → assign category → publish.

## 5. Notion-Style Editor — Block Set (v1, timeboxed per PRD §9)

| Block | Tiptap extension |
|---|---|
| Paragraph | Base |
| Heading (H1–H3) | `@tiptap/extension-heading` |
| Image | Custom node, uploads to blob storage (Vercel Blob / S3) |
| Quote | `@tiptap/extension-blockquote` |
| Bulleted/numbered list | Base list extensions |
| Embed (social post) | Custom node — renders `external_posts` card inline by ID |
| Divider | `@tiptap/extension-horizontal-rule` |

- `/` slash command menu (shadcn `Command` component) for block insertion.
- Drag handle for reordering (`@tiptap/extension-drag-handle` or custom via `dnd-kit`, restyled with shadcn tokens).
- Autosave: debounced `PATCH /api/admin/articles/:id` every 3s of inactivity; explicit "Publish" / "Schedule" actions separate from autosave.

## 6. API Surface (Route Handlers)

```
GET  /api/feed?type=all|article|post&category=&cursor=      → unified feed, cursor-paginated
GET  /api/feed/trending                                        → cached trending list
GET  /api/categories                                            → category list

# Admin (all behind auth middleware, role=admin)
POST   /api/admin/articles
PATCH  /api/admin/articles/:id
DELETE /api/admin/articles/:id
GET    /api/admin/articles?status=

POST   /api/admin/external-posts/preview      { url }
POST   /api/admin/external-posts
PATCH  /api/admin/external-posts/:id

POST   /api/admin/categories
PATCH  /api/admin/categories/:id
DELETE /api/admin/categories/:id

GET  /api/admin/analytics/summary?range=7d|30d|90d
GET  /api/admin/analytics/top-content?range=
GET  /api/admin/analytics/export.csv
```

## 7. Component Architecture (shadcn-only)

```
/components
  /feed
    feed-list.tsx           -- server component, renders cards
    article-card.tsx        -- built on shadcn Card
    external-post-card.tsx  -- built on shadcn Card, source-specific badge
    trending-sidebar.tsx    -- shadcn Tabs (Trending/Recent) + ScrollArea
    category-pills.tsx      -- shadcn Badge/ToggleGroup
  /reader
    article-body.tsx        -- renders Tiptap JSON -> typographic HTML
  /admin
    /editor
      editor-shell.tsx
      slash-menu.tsx         -- shadcn Command
      embed-block.tsx
    /dashboard
      stats-cards.tsx        -- shadcn Card + Recharts
      top-content-table.tsx  -- shadcn Table
    /categories
      category-manager.tsx   -- shadcn Dialog + Table
  /shared
    empty-state.tsx
    source-badge.tsx
```

**Rule:** one card primitive (`<FeedCard>`) with a `variant` prop (`article | external_post`) underlying both `article-card` and `external-post-card` to avoid duplicated layout logic — enforces the PRD's "compact, scalable" constraint.

## 8. Code Style & Scalability Rules

- **TypeScript strict mode** on; no `any` without an inline justification comment.
- **ESLint + Prettier**, enforced via pre-commit hook (Husky + lint-staged).
- **File size guideline:** components > 200 lines get split; extract hooks (`use-feed.ts`, `use-trending.ts`) rather than inlining data logic in components.
- **No duplicated card/layout logic** — shared primitives per §7.
- **Server-first:** default to React Server Components; `"use client"` only where state/interactivity is required (editor, filters, dashboard charts).
- **Naming:** kebab-case files, PascalCase components, camelCase functions/vars.
- **Zod** for all API input validation (route handlers validate body/query before touching DB).

## 9. Analytics Implementation

- Lightweight first-party pageview beacon (`navigator.sendBeacon` on route change) → `POST /api/track` → inserts into `page_views`.
- No cookies beyond an anonymous session id (no PII, no cross-site tracking) — keeps this outside GDPR consent-banner territory for basic analytics, but confirm with legal before launch in EU markets.
- Admin dashboard aggregates via scheduled rollup queries (daily cron materializes `analytics_daily_rollup` table) so dashboard reads are fast even as `page_views` grows.

## 10. Non-Functional Requirements

- **Performance:** home feed TTFB < 300ms (server-rendered, cached trending), LCP < 2.5s on 4G.
- **Scalability:** feed queries paginated via cursor, not offset; DB indices per §2.
- **Accessibility:** shadcn components are Radix-based (already a11y-compliant); enforce alt text on all images in editor.