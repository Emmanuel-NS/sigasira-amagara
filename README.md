# Sigasira Amagara Ltd Frontend Preview

A Vite + React + TypeScript experience that mirrors the real Sigasira Amagara Ltd brand system. The UI features the official light/dark logos and lets admins steer every public-facing section from the built-in console.

## Features

- **Brand-perfect theming** – official logos, hero treatments, and palette-aware typography that stay legible in light/dark modes.
- **Public routes** – landing hero, mission & vision cards, marketplace with filtering/sorting, founder inspiration timeline, community give-back hub with video embeds, and team preview.
- **People ops hub** – illustrated profile gallery on `/team` plus an admin-only People Manager to add, edit, or remove teammates so public bios stay in sync.
- **Admin console + access gate** – `/admin/login` now prompts an environment-defined passcode before rendering the dashboard, and includes a quick “View customer site” link plus logout control.
- **Data layer** – seed records in `src/data` preloaded into context for categories, products, community stories, videos, founder story, and team members.

## Getting Started

1. Ensure you are running **Node.js 20.19+ or 22.12+** as required by Vite 7.
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Copy `.env.example` to `.env` and set the secure admin passcode:
   ```powershell
   Copy-Item .env.example .env
   ```
   Then edit `.env` to update `VITE_ADMIN_PASSCODE`.
4. Launch the dev server:
   ```powershell
   npm run dev
   ```
5. Build for production (requires compatible Node version):
   ```powershell
   npm run build
   ```
6. Optional: run `npm run preview` after a successful build to inspect the static output locally.

### Environment Variables

| Key | Description | Default |
| --- | --- | --- |
| `VITE_ADMIN_PASSCODE` | Passcode required on `/admin/login`. | `sigasira-admin` |
| `VITE_BUSINESS_NAME` | Public-facing brand name. | `Sigasira Amagara Ltd` |
| `VITE_BUSINESS_TAGLINE` | Short supporting tagline. | `Your Health, Our Concern.` |
| `VITE_BUSINESS_LOCATION` | Address string in footer/contact spots. | `Kigali, Rwanda` |
| `VITE_BUSINESS_PHONE` | Hotline/WhatsApp number displayed across the site. | `+250 784 263 916` |
| `VITE_BUSINESS_EMAIL` | Contact email surfaced in the footer. | `imibereho.imirire2021@gmail.com` |
| `VITE_DELIVERY_PROMISE` | Short logistics blurb in the footer. | `Kigali same-day delivery • Regional partners across East Africa.` |
| `VITE_ORDER_GREETING` | Intro message for WhatsApp product deep links. | `Hello Sigasira Amagara team` |
| `VITE_ADMIN_CONSOLE_NAME` | Name shown in the admin sidebar. | `Sigasira OS` |
| `VITE_ADMIN_CONSOLE_HEADER` | H1 in the admin workspace. | `Operations Console` |
| `VITE_ADMIN_CONSOLE_SUBHEAD` | Admin header subcopy. | `Draft content, refresh categories, and curate education assets.` |
| `VITE_ADMIN_LOGIN_NOTICE` | Helper text on the admin login page. | `Only trusted Sigasira Amagara operators should continue. Need help? Contact the founder directly.` |
| `VITE_STAT_1_LABEL` | Headline for the first hero stat. | `Communities served` |
| `VITE_STAT_1_VALUE` | Primary number for the first stat. | `42` |
| `VITE_STAT_1_DETAIL` | Supporting copy for the first stat. | `nutrition circles` |
| `VITE_STAT_2_LABEL` | Headline for the second hero stat. | `Deliveries / week` |
| `VITE_STAT_2_VALUE` | Primary number for the second stat. | `350+` |
| `VITE_STAT_2_DETAIL` | Supporting copy for the second stat. | `across Kigali` |
| `VITE_STAT_3_LABEL` | Headline for the third hero stat. | `Women suppliers` |
| `VITE_STAT_3_VALUE` | Primary number for the third stat. | `68%` |
| `VITE_STAT_3_DETAIL` | Supporting copy for the third stat. | `of our farmer network` |

### Admin Access

- Navigate to `http://localhost:5173/admin/login` (or `/admin/login` in production) to open the secure prompt.
- Enter the passcode stored in `VITE_ADMIN_PASSCODE` to unlock the dashboard.
- Use the “Log out” button in the admin header to clear your session; the “View customer site” link jumps straight back to the public experience.

## Project Structure

- `src/components` – shared UI primitives like header, footer, cards, the theme toggle, and the logo wrapper.
- `src/pages` – public experiences plus admin sub-routes.
- `src/context/OperationsContext.tsx` – central source of truth for categories, products, and community media with helper hooks.
- `src/data` – seed content that hydrates the context on load.
- `public/assets` – official logo SVGs and minimalist product/community illustrations.

## Next Steps

- Persist admin-created entries to a backend or local storage so changes survive refreshes.
- Wire marketplace ordering to live WhatsApp/fulfillment APIs.
- Extend the admin console with authentication and role-based permissions.

> This repository currently contains mock data only; the passcode gate is purely client-side and should be replaced with real authentication before production use.
