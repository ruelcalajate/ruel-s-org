# Ruel's Org

Marketing site + interactive product demo for Ruel's Org, a cross-channel
marketing reporting tool (Google Ads, Meta Ads, GA4).

- `/` — marketing homepage
- `/product` — Google Ads API use case, scopes, and data handling (the page a
  reviewer should read first)
- `/demo` — embedded interactive product prototype
- `/about` — contact info
- `/privacy`, `/terms` — legal pages
- `public/demo/index.html` — the standalone prototype app itself (plain
  HTML/CSS/JS, no build step, populated with sample data only)

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Deploy: GitHub → Vercel

1. Create a new empty repository on GitHub (no README/license — this project
   already has one).
2. From this folder:
   ```bash
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git branch -M main
   git push -u origin main
   ```
3. Go to https://vercel.com, sign in with GitHub, click **Add New → Project**,
   and import the repository you just pushed. Vercel auto-detects Next.js —
   no configuration needed. Click **Deploy**.
4. Vercel gives you a `https://<project>.vercel.app` URL. That's the website
   to submit in the Google Ads API application.

## After deploying

Update the Google Ads API application's website field to the Vercel URL, and
resubmit as a new application (the rejection email says not to resubmit the
same form with the same answers — since the website is now different, this
is a materially different submission).
