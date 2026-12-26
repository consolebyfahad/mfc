# Google Play compliance notes — website + game

This document maps the **actual** MFC Godot implementation to Play requirements.  
Having these pages does **not** by itself mean the app is approved.

## Data collection findings (from game codebase)

| Data | Collected? | Where |
|------|------------|--------|
| Guest / offline play | Yes | No account required |
| Email/password accounts | No | — |
| Supabase anonymous auth user ID | Yes (if online) | Supabase Auth |
| Public username | Yes (if online) | Supabase `players` |
| Online best score | Yes (if online) | Supabase `scores` |
| Local best score & settings | Yes | Device `user://` |
| Session tokens | Yes (if online) | Device `user://supabase_session.cfg` |
| Ads / analytics / crash SDKs | No in reviewed Godot project | — |
| Email in-game | No | Support email only if user contacts you |

Backend: **Supabase** (`config/supabase_config.gd`). Publishable key in client only (no service role in app).

## Account deletion

- **Not** traditional registered accounts — anonymous Supabase users + leaderboard.
- **In-app:** `PlayerManager.reset_online_identity()` exists but is **not** exposed in Settings UI as of this audit; local uninstall/clear storage still works.
- **Website:** `/delete-account` form → Resend email if configured, else **mailto** fallback (no fake success).
- **You must** manually delete `auth.users` (and related rows) in Supabase when handling requests.

## Remaining Godot / Console tasks

- [ ] Set real URLs in `app_config.gd`
- [ ] `NEXT_PUBLIC_SUPPORT_EMAIL` on Vercel
- [ ] Play Console **Data safety** form aligned with privacy policy
- [ ] Store listing, content rating, signed AAB
- [ ] Optional: wire in-app “reset online identity” or link to deletion URL from Settings

## URLs for Play Console (after Vercel deploy)

Replace `YOUR-DOMAIN`:

- Privacy: `https://YOUR-DOMAIN/privacy-policy`
- Deletion: `https://YOUR-DOMAIN/delete-account`