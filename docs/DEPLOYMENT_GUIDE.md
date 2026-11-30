# Number Fusion — Deployment Guide

## Recommended host: Netlify Free

Number Fusion is a static Vite/Phaser application. It requires no server, database, secrets, API credentials, or SPA rewrite rule. Netlify provides HTTPS on its free tier and is the recommended external-playtest host.

The committed `netlify.toml` configures:

- Build command: `npm run build`
- Publish directory: `dist`
- Node.js: `24`

Vite uses its default root base (`/`). The generated `dist/index.html` references `/assets/...`, which is correct when the application is deployed at a Netlify site's root URL.

## Deploy from GitHub

1. Push the verified local commits to `origin/main` after authenticating with GitHub.
2. Sign in to Netlify and choose **Add new site** → **Import an existing project** → **GitHub**.
3. Select `Samarasan/number-fusion` and authorize only the requested repository access.
4. Confirm the automatically detected settings: build command `npm run build`, publish directory `dist`, Node 24.
5. Deploy. Netlify supplies an HTTPS `*.netlify.app` URL; share that URL with playtesters.
6. Open the deployed URL in a fresh browser and run the checks below before inviting external testers.

## Manual static deploy alternative

Run `npm run build`, then drag the generated `dist/` directory into Netlify Drop while signed in. This also creates an HTTPS Netlify URL, but Git-connected deploys are preferred for repeatable updates.

## Post-deploy release checks

- Open the HTTPS URL on desktop and at 320 × 568, 360 × 800, 390 × 844, and 430 × 932.
- Confirm a first-time tutorial appears in a fresh browser profile.
- Complete or skip it, refresh, and confirm tutorial completion, best score, progression, and sound preference persist.
- Make a merge, reach a Fusion Streak, pause/resume, restart, and play to game over.
- Check the browser console for errors and verify `/assets/` resources return successfully.

## Vercel alternative

Vercel can deploy the same repository with framework preset **Vite**, build command `npm run build`, and output directory `dist`. Its default root deployment also supports Vite's `/assets/...` paths. No `vercel.json` is needed for this single-page, no-route application.

## Security and privacy

Do not add API keys, tracking secrets, or user identifiers to this static frontend. Browser data remains local through `localStorage`; clearing site data resets local scores, preferences, tutorial state, and player statistics.
