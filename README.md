# HawkTech

Marketing website and enquiry platform for **HawkTech**, an IT solutions company based in **Kathmandu, Nepal**. HawkTech helps businesses grow with modern websites, mobile apps, brand design, video and digital marketing.

- Website: [https://hawktech.com](https://hawktech.com) (configure via `NEXT_PUBLIC_SITE_URL`)
- Email: [info@hawktech.com](mailto:info@hawktech.com)
- Phone: [+977 9747968501](tel:+9779747968501)
- Location: Kathmandu, Nepal

## Services

The service catalogue lives in [`src/data/services.ts`](src/data/services.ts) and powers the services listing and dynamic detail pages.

| Service | Slug | Category |
| --- | --- | --- |
| Web Development | `web-development` | Development |
| Mobile App Development | `mobile-development` | Mobile Solutions |
| Graphic Design | `graphic-design` | Creative Design |
| Video Editing | `video-editing` | Visual Storytelling |
| Digital Marketing | `digital-marketing` | Digital Growth |

Each service includes a short/long description, image, Lucide icon, features, process steps, technologies and FAQs.

## Tech Stack

- **Framework:** [Next.js 16.4.6](https://nextjs.org) (App Router, Turbopack, Cache Components, Partial Prefetching, React Compiler)
- **UI:** [React 19.3.1](https://react.dev), [Tailwind CSS 4.3.5](https://tailwindcss.com), [Base UI](https://base-ui.com), `lucide-react`, `react-icons`
- **Language:** TypeScript 5
- **Validation:** [Zod 4](https://zod.dev)
- **Email/enquiry storage:** [googleapis](https://github.com/googleapis/google-api-nodejs-client) (Google Sheets API) with a service account
- **Rate limiting:** [@upstash/ratelimit](https://github.com/upstash/ratelimit) + [@upstash/redis](https://upstash.com)
- **Tooling:** pnpm 12.28.0, ESLint 10, Node.js 22.15.0

## Features

- Responsive marketing pages: home, about, services, contact and dashboard placeholders
- Dynamic service detail pages driven by a typed data model
- Light/dark theme with no-flash initialization and a persisted preference
- Contact enquiry form with client-side and server-side (Zod) validation
- Honeypot spam protection and IP-based rate limiting (sliding window, fails open)
- Enquiries appended to a Google Sheet via a service account
- SEO metadata, Open Graph and Twitter cards
- Floating WhatsApp and quick-contact actions

## Getting Started

### Prerequisites

- Node.js `22.15.0` (see [`.nvmrc`](.nvmrc))
- pnpm `12.28.0` (`packageManager` is pinned in `package.json`)

### Install

```bash
pnpm install
```

### Configure environment

Copy the example file and fill in the values:

```bash
cp .env.example .env
```

| Variable | Required | Description |
| --- | --- | --- |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | Yes | Service account `client_email` used to write enquiries |
| `GOOGLE_PRIVATE_KEY` | Yes | Service account `private_key` (real newlines or `\n` escapes) |
| `GOOGLE_SHEET_ID` | Yes | Target Google Sheet ID |
| `GOOGLE_SHEET_NAME` | No | Sheet tab name, defaults to `Sheet1` |
| `UPSTASH_REDIS_REST_URL` | No | Upstash Redis REST URL. If omitted, rate limiting is disabled |
| `UPSTASH_REDIS_REST_TOKEN` | No | Upstash Redis REST token |
| `NEXT_PUBLIC_SITE_URL` | No | Absolute site URL for metadata; defaults to `https://hawktech.com` |

> Never commit `.env`. It is git-ignored.

### Run

```bash
pnpm dev       # start the development server at http://localhost:3000
```

### Build and run production

```bash
pnpm build
pnpm start
```

### Lint

```bash
pnpm lint
```

## API

### `POST /api/enquiry`

Accepts a JSON enquiry, validates it, applies the honeypot and rate limit, then appends a row to the configured Google Sheet.

**Request**

```json
{
  "fullName": "Jane Doe",
  "email": "jane@example.com",
  "phone": "+977 9800000000",
  "service": "Web Development",
  "message": "We need a new company website.",
  "website": ""
}
```

**Success**

```json
{ "ok": true }
```

**Validation error (`400`)**

```json
{
  "ok": false,
  "message": "Please check the form and try again.",
  "errors": { "email": "Enter a valid email" }
}
```

**Rate limited (`429`)**

```json
{ "ok": false, "message": "Too many requests. Please try again later." }
```

Details:

- Validation: name 2–100 chars, valid email, phone 7–30 chars, service, message 10–2000 chars.
- Honeypot: a filled `website` field returns `{ "ok": true }` without writing.
- Rate limit: 3 requests per 10 minutes per client IP. The limit is skipped when Upstash is not configured and fails open on Upstash errors.
- Sheet columns (`A:F`): submitted timestamp (Asia/Kathmandu), full name, email, phone, service, message.

## Routes

| Route | Description |
| --- | --- |
| `/` | Home |
| `/about` | About HawkTech |
| `/services` | Services listing |
| `/services/[slug]` | Dynamic service detail (e.g. `/services/web-development`) |
| `/contact` | Contact page with enquiry form |
| `/dashboard/profile` | Dashboard profile placeholder |
| `/dashboard/setting` | Dashboard settings placeholder |
| `/api/enquiry` | Enquiry submission endpoint |

## Project Structure

```text
src/
├─ app/
│  ├─ (public)/            # marketing pages and dashboard placeholders
│  ├─ api/enquiry/         # enquiry submission route
│  ├─ layout.tsx           # root layout, metadata, theme init
│  ├─ globals.css
│  ├─ error.tsx
│  └─ not-found.tsx
├─ components/
│  ├─ home/                # home page sections
│  ├─ layout/              # header, footer, theme, floating actions
│  ├─ serviceDetails/      # service detail sections
│  ├─ services/            # service listing components
│  └─ ui/                  # shared UI primitives
├─ constants/routes.ts     # route helpers
├─ data/services.ts        # service catalogue
├─ lib/                    # rate limit, request IP, validation, utils
├─ services/               # Google Sheets integration
├─ styles/                 # CSS modules
└─ types/                  # shared TypeScript types
```

## Deployment

Deploy on any Node.js host that supports Next.js (for example Vercel). Set the environment variables from the table above in the hosting dashboard. The Google service account must have edit access to the target Sheet, and Upstash (if used) must be reachable from the runtime.

## License

Private and proprietary. All rights reserved.
