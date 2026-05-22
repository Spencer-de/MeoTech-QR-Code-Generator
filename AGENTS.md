# AGENTS.md — QR Code Generator

## Build / Lint / Typecheck Commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build via Vite |
| `npm run preview` | Preview production build |
| `npm run lint` | ESLint on all files (flat config) |
| `npm run typecheck` | `tsc --noEmit -p tsconfig.app.json` |

There is no test framework configured. If you add tests, use Vitest (compatible with Vite) and place tests alongside source files as `*.test.ts` or `*.test.tsx`.

## Project Structure

```
src/
├── App.tsx               # Root component (default export)
├── main.tsx              # Entry point
├── index.css             # Tailwind directives + global styles
├── types.ts              # Shared TypeScript types
├── vite-env.d.ts         # Vite client type reference
├── constants/
│   └── qrTypes.ts        # QR_TYPES array + QR_CATEGORIES
├── utils/
│   └── supabase.ts       # Supabase client + API helpers
└── components/
    ├── QRTypeSelector.tsx
    ├── QRPreview.tsx
    ├── QRCustomizer.tsx
    └── QRForms/          # One form component per QR type
        ├── FormRouter.tsx   # Switch-based form selector
        ├── WebsiteForm.tsx
        ├── WiFiForm.tsx
        ├── VCardForm.tsx
        ├── FileForm.tsx
        ├── SocialForm.tsx
        ├── AppsForm.tsx
        ├── LinksForm.tsx
        ├── CouponForm.tsx
        ├── BusinessForm.tsx
        ├── MenuForm.tsx
        └── ImagesForm.tsx
```

## Code Style Guidelines

### Imports
- Group order: third-party → `../types` → local components → CSS/assets.
- Use single quotes.
- No blank line between import groups.

```ts
import { useState, useEffect } from 'react';
import { QRType, QRConfiguration } from '../types';
import { QRTypeSelector } from './components/QRTypeSelector';
```

### Formatting
- Semicolons required.
- Indent with 2 spaces.
- Semicolons at end of statements.

### Components
- **Named exports** for all components (`export const Foo = (...) => { ... }`).
- **Default export** for `App.tsx` only.
- Props interface defined in the same file, named `<ComponentName>Props`.
- Arrow function components.
- Destructure props inline.

```ts
interface WebsiteFormProps {
  config: QRConfiguration;
  onChange: (config: QRConfiguration) => void;
}

export const WebsiteForm = ({ config, onChange }: WebsiteFormProps) => {
```

### Types & Naming
- **PascalCase**: components, types, interfaces, type aliases.
- **camelCase**: variables, functions, props.
- **UPPER_CASE**: exported constants (`QR_TYPES`, `QR_CATEGORIES`).
- Shared types go in `src/types.ts`; component-local interfaces stay in component file.
- Avoid `any` — prefer explicit types. Existing code uses `any` in a few places (`QRConfiguration` index signature, `generateQRValue` param); aim to tighten these up over time.

### Error Handling
- Use `try/catch` with a `console.error` description and user-facing `alert`.
- Async functions use `try/catch/finally` (see `handleSaveQR` in `App.tsx`).
- Throw errors from util functions; let callers handle them.

```ts
try {
  await saveQRCode({ ... });
} catch (error) {
  console.error('Failed to save QR code:', error);
  alert('Failed to save QR code. Please try again.');
} finally {
  setIsSaving(false);
}
```

### Styling
- **Tailwind CSS only** — no CSS modules, no styled-components.
- Use utility classes directly in JSX.
- No custom CSS files except `index.css` (only `@tailwind` directives and base component styles).
- Common pattern: `className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"`

### State & Hooks
- `useState` for local state.
- `useEffect` for side effects (used sparingly).
- State variables are camelCase: `isSaving`, `showMobileMenu`.

### Supabase / Env
- Env vars via `import.meta.env.VITE_*` (Vite convention).
- Supabase client created once in `utils/supabase.ts` and exported.

### No Comments
- Do not add comments to code. Let the code speak for itself.

### Common Pitfalls
- The `QRConfiguration` type is `{ [key: string]: any }` — use string indexing when accessing config fields.
- `lucide-react` icons are imported individually (e.g., `import { Download } from 'lucide-react'`) or via `import * as Icons from 'lucide-react'` with dynamic access `(Icons as any)[iconName]`.
- `qrcode.react` is imported as `import { QRCodeSVG as QRCode } from 'qrcode.react'`.
- New QR type forms must be added to: (a) `FormRouter.tsx` switch, (b) `QR_TYPES` array in `constants/qrTypes.ts`, (c) `requiredFields` in `App.tsx`, (d) `generateQRValue` switch in `utils/supabase.ts`.

### Supabase Migrations
- SQL migrations live in `supabase/migrations/`. Name format: `<timestamp>_<description>.sql`.

### ESLint Config (flat)
- Config in `eslint.config.js` (ESM, flat config).
- Extends `@eslint/js` recommended + `typescript-eslint` recommended.
- `react-refresh/only-export-components` is set to `warn` with `allowConstantExport: true`.
