# MFC – Dil Wala Burger — Website

Minimal Next.js site for Google Play: landing page, privacy policy, account/data deletion, and about.

Built from the actual Godot project behavior (offline play + optional Supabase anonymous leaderboard).

## Routes

| Path | Purpose |
|------|---------|
| `/` | Landing |
| `/privacy-policy` | Privacy Policy |
| `/delete-account` | Data deletion requests |
| `/about` | Developer info |

## Local development

```bash
cd D:\mfc-dil-wala-burger-website
cp .env.example .env.local
# Edit .env.local — at minimum NEXT_PUBLIC_SUPPORT_EMAIL and NEXT_PUBLIC_SITE_URL
npm run dev
```

Open http://localhost:3000

## Vercel deployment

1. Push this folder to a Git repo (GitHub/GitLab).
2. [vercel.com](https://vercel.com) → **Add New Project** → import the repo.
3. **Root directory:** `mfc-dil-wala-burger-website` (if monorepo) or repo root if this is the only project.
4. **Environment variables** (Production + Preview):

   | Variable | Example |
   |----------|---------|
   | `NEXT_PUBLIC_SITE_URL` | `https://mfc-dilwala.vercel.app` |
   | `NEXT_PUBLIC_SUPPORT_EMAIL` | your real support email |
   | `NEXT_PUBLIC_DEVELOPER_NAME` | `OctoPlay` |
   | `NEXT_PUBLIC_APP_VERSION` | `1.0.0` |
   | `NEXT_PUBLIC_PLAY_STORE_URL` | (add when listing is live) |
   | `RESEND_API_KEY` | (optional) |
   | `RESEND_FROM_EMAIL` | verified sender in Resend |

5. Deploy. Vercel provides HTTPS automatically.

## Godot app URLs

After deploy, set in `scripts/app_config.gd`:

```gdscript
const PRIVACY_POLICY_URL := "https://YOUR-DOMAIN/privacy-policy"
const ACCOUNT_DELETION_URL := "https://YOUR-DOMAIN/delete-account"
const SUPPORT_EMAIL := "your-support@email.com"
```

Play Console:

- **Privacy policy URL** → `https://YOUR-DOMAIN/privacy-policy`
- **Account deletion URL** (if prompted) → `https://YOUR-DOMAIN/delete-account`

See `COMPLIANCE.md` in this folder.

## Assets

Game art copied from the Godot project (`logo.png`, character, burger) under `public/assets/`.