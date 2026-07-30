# Trendsapio Web

Monorepo (Turborepo) with a Next.js 15 app at `/apps/web`.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Clone the Repository](#clone-the-repository)
- [Project Details](#project-details)
- [Install Dependencies](#install-dependencies)
- [Project Structure](#project-structure)
- [Environment Setup](#environment-setup)
- [Run in Development](#run-in-development)
- [Build for Production](#build-for-production)

---

## Prerequisites

- **Node.js**: 22.17.1 (LTS 22 is fine)
- **pnpm**: 9.x (use Corepack)
- **Git**: latest
- **Google Cloud CLI**: `gcloud` (for deployment)
- **A Google Cloud project** with:
  - Artifact Registry (or Docker Hub) for images
  - Cloud Run enabled
  - Billing enabled

Check versions:

```bash
node -v
corepack enable
pnpm -v
gcloud version
```

---

## Clone the Repository

```bash
git clone https://github.com/thesehgal/digital-trend-frontend-react.git
cd digital-trend-frontend-react
```

---

## Project Details

- **React**: 19.0
- **Node.js**: 22.17.1
- **Package Manager**: pnpm 9.15.2
- **Monorepo Tool**: Turborepo
- **Project Location**: `/apps/web`

---

## Install Dependencies

```bash
pnpm install
```

---

## Project Structure

```
.
├─ apps/
│  └─ web/               # Next.js 15 app (React 19)
├─ packages/             # (optional) shared packages
├─ turbo.json            # Turborepo pipeline
└─ pnpm-workspace.yaml   # Workspace definition
```

---

## Environment Setup

Create `/apps/web/.env.local` with the following (sample values):

```env
# /apps/web/.env.local
NEXT_PUBLIC_BACKEND_HOST_URL=
NEXT_PUBLIC_MEDIA_URL=
NEXT_PUBLIC_SOCKET_URL=
NEXT_PUBLIC_MESSAGE_URL=
NEXT_PUBLIC_ASSET_URL=
```

> Do not commit `.env.local`. Add it to `.gitignore` if not already.

---

## Run in Development

```bash
# From repo root
pnpm run dev --filter=web
# or
pnpm turbo run dev --filter=web
```

The app will be available at: [http://localhost:4200](http://localhost:4200)

---

## Build for Production

```bash
pnpm turbo run build --filter=web
```

Output: `/apps/web/.next/`
