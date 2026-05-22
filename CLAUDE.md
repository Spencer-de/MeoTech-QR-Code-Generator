# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run lint` | ESLint (flat config) |
| `npm run typecheck` | `tsc --noEmit -p tsconfig.app.json` |

No test framework is configured. If tests are added, use Vitest and place them alongside source files as `*.test.ts` / `*.test.tsx`.

## Architecture

React 18 + TypeScript + Vite SPA. Styling is Tailwind CSS only — no CSS modules or styled-components. Backend is Supabase (Postgres). Icons come from `lucide-react`; QR rendering uses `qrcode.react`.

### Data flow

`App.tsx` owns all top-level state: `selectedType`, `config` (the free-form `QRConfiguration` object), `colors`, and `errorCorrection`. These flow down as props:

- `QRTypeSelector` → user picks a `QRType`
- `FormRouter` → renders the matching `QRForms/<Type>Form` which writes into `config`
- `QRCustomizer` → edits `colors` and `errorCorrection`
- `QRPreview` → calls `generateQRValue(type, config)` to produce the QR string, then renders `QRCodeSVG`
- "Generate & Save" → calls `saveQRCode()` in `utils/supabase.ts` to persist to the `qr_codes` table

### Adding a new QR type

Four files must be updated in sync — miss any one and the feature will be broken or type-unsafe:

1. **`src/types.ts`** — add the new id to the `QRType` union
2. **`src/constants/qrTypes.ts`** — add an entry to `QR_TYPES` (and `QR_CATEGORIES` if it's a new category)
3. **`src/components/QRForms/FormRouter.tsx`** — add a `case` for the new type
4. **`src/utils/supabase.ts`** — add a `case` to `generateQRValue`
5. **`src/App.tsx`** — add the type's required fields to the `requiredFields` record

### Supabase

- Client is created once in `src/utils/supabase.ts` and exported as `supabase`.
- Env vars: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (Vite `import.meta.env` convention).
- SQL migrations live in `supabase/migrations/` — name format `<timestamp>_<description>.sql`.
- The `qr_codes` table uses snake_case columns (`custom_colors`, `error_correction`, `short_code`, `scan_count`).

## Code conventions

- **Named exports** everywhere except `App.tsx` (default export).
- Props interface in the same file, named `<ComponentName>Props`.
- Import order: third-party → `../types` → local components. Single quotes, no blank lines between groups.
- `lucide-react` icons imported individually or via `import * as Icons from 'lucide-react'` with `(Icons as any)[iconName]` for dynamic access.
- `QRCodeSVG` imported as `import { QRCodeSVG as QRCode } from 'qrcode.react'`.
- `QRConfiguration` is `{ [key: string]: any }` — use string indexing when accessing config fields.
- No comments in code.
