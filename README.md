# ClickForge — Forked from Ecommerce-AwesomeGear

This repo is an adapted copy of the original project, rebranded for ClickForge.
Changes include:
- Branding replacements to 'ClickForge'
- Added logo at `public/logo-clickforge.svg`
- Theme CSS at `styles/clickforge-theme.css`
- package.json name changed to 'clickforge-store'

## Local setup
1. Copy `.env.example` (if present) to `.env.local` and set:
   - MONGODB_URI
   - NEXTAUTH_SECRET
   - NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
   - STRIPE_SECRET_KEY (server-only)
   - NEXT_PUBLIC_SANITY_TOKEN (optional)
2. Install & run:
   ```bash
   npm install
   npm run dev
   ```

## Security notes
- Do NOT expose secret keys as NEXT_PUBLIC_*.
- Protect or remove seed endpoints before deploying to production.
