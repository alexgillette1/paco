# Setup Instructions for PACO Expert Onboarding App

## Quick Start

1. **Clone your GitHub repository:**
   ```bash
   git clone https://github.com/alexgillette1/paco.git
   cd paco
   ```

2. **Copy all files from this sandbox to your local clone**

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Build for production:**
   ```bash
   npm run build
   ```

## File Structure Overview

### Root Configuration Files (Copy these first)
- `.env` - Environment variables
- `.gitignore` - Git ignore rules
- `.npmrc` - NPM configuration
- `package.json` - Dependencies and scripts
- `package-lock.json` - Locked dependency versions
- `astro.config.mjs` - Astro configuration
- `components.json` - shadCN component config
- `tsconfig.json` - TypeScript configuration
- `wrangler.jsonc` - Cloudflare Workers config
- `worker-configuration.d.ts` - Worker types
- `blaxel.toml` - Blaxel configuration

### Documentation Files
- `README.md` - Project README
- `ONBOARDING_QUESTIONS.md` - Complete onboarding form documentation

### Core Application Files

#### Main Pages
- `src/pages/index.astro` - Home page with onboarding form
- `src/layouts/main.astro` - Main layout wrapper

#### Key Components
- `src/components/PhysicianOnboardingForm.tsx` - Multi-step onboarding form (MAIN COMPONENT)
- `src/components/ExpertDashboard.tsx` - Expert dashboard after onboarding (MAIN COMPONENT)

#### API Routes
- `src/pages/api/verify-credentials.ts` - Credential verification endpoint

#### Library Files
- `src/lib/base-url.ts` - Base URL helper
- `src/lib/utils.ts` - Utility functions
- `src/middleware.ts` - Astro middleware

#### UI Components (shadCN)
All located in `src/components/ui/`:
- accordion.tsx, alert-dialog.tsx, alert.tsx, aspect-ratio.tsx
- avatar.tsx, badge.tsx, breadcrumb.tsx, button.tsx
- calendar.tsx, card.tsx, carousel.tsx, chart.tsx
- checkbox.tsx, collapsible.tsx, command.tsx, context-menu.tsx
- dialog.tsx, drawer.tsx, dropdown-menu.tsx, form.tsx
- hover-card.tsx, input-otp.tsx, input.tsx, label.tsx
- menubar.tsx, navigation-menu.tsx, pagination.tsx, popover.tsx
- progress.tsx, radio-group.tsx, resizable.tsx, scroll-area.tsx
- select.tsx, separator.tsx, sheet.tsx, sidebar.tsx
- skeleton.tsx, slider.tsx, sonner.tsx, switch.tsx
- table.tsx, tabs.tsx, textarea.tsx, toggle-group.tsx
- toggle.tsx, tooltip.tsx

#### Webflow Site Components
All Devlink components in `src/site-components/`:
- `DevLinkProvider.jsx/d.ts` - Provider wrapper
- `Navbar.jsx/d.ts`, `Footer.jsx/d.ts`, `Cta.jsx/d.ts`
- `global.css` - Webflow component styles
- `_Builtin/` - 200+ built-in Webflow components
- `values/` - Webflow value functions
- `css/` - Webflow CSS files

### Generated Files
- `generated/webflow.css` - Webflow design tokens
- `generated/fonts.css` - Font imports
- `generated/dev-only.js` - Dev utilities

### Styles
- `src/styles/global.css` - Global styles with Tailwind

### Public Assets
- `public/favicon.ico` - Site favicon
- `public/robots.txt` - Search engine crawler rules
- `src/assets/` - SVG assets

### Type Definitions
- `src/env.d.ts` - Environment type definitions
- `src/hooks/use-mobile.ts` - Mobile detection hook

## Total File Count
- **410 files** total
- **36,948+ lines of code**

## Important Notes

### Environment Variables
Make sure to set up your `.env` file with necessary variables for:
- Webflow CMS tokens (if using CMS)
- API endpoints
- Any third-party service keys

### After Copying Files

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Test the development server:**
   ```bash
   npm run dev
   ```
   Visit http://localhost:3000

3. **Commit and push to GitHub:**
   ```bash
   git add .
   git commit -m "Initial commit: Expert onboarding application"
   git push -u origin main
   ```

## Key Features Included

✅ Multi-step physician onboarding form with:
- Personal Information
- Professional Credentials  
- Practice Information
- Availability & Preferences
- Legal & Compliance

✅ Expert Dashboard with:
- Profile overview
- Quick actions (Appointments, Availability, Bank)
- Statistics cards
- Recent activity

✅ Full Webflow design system integration
✅ shadCN UI component library
✅ TypeScript support
✅ Cloudflare Workers deployment ready
✅ Form validation with Zod
✅ Responsive design

## Deployment

Deploy to Cloudflare Workers:
```bash
npm run preview
```

## Need Help?

Refer to:
- `ONBOARDING_QUESTIONS.md` for complete form field documentation
- `README.md` for general project information
- Astro docs: https://docs.astro.build
- Cloudflare Workers docs: https://developers.cloudflare.com/workers/

---

Created: April 6, 2026
Repository: https://github.com/alexgillette1/paco
