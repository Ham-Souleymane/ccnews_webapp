# Website Deployment Guide — C.C.NEWS

The static website lives at `public/website/index.html`.  
Before deploying, replace all placeholder text:

| Placeholder | Replace with |
|---|---|
| `[PUBLISHER_NAME]` | Legal name of the owner/publisher |
| `[COMPANY_ADDRESS]` | Full postal address |
| `YOUR_APP_ID` | Your Google Play package name |
| `+213XXXXXXXXX` | Your real phone number |

---

## Option A — GitHub Pages (free, recommended)

1. Push the whole project to a GitHub repository.
2. Go to **Settings → Pages** in your repo.
3. Set **Source** to `Deploy from a branch`, branch `main`, folder `/ (root)`.
4. GitHub serves `public/website/index.html` at  
   `https://<your-username>.github.io/<repo-name>/website/`

> **Custom domain:** add a `CNAME` file to `public/website/` with your domain (e.g. `ccnews.app`), then point your DNS A record to `185.199.108.153`.

---

## Option B — Netlify (free tier, recommended for custom domain)

1. Sign up at <https://netlify.com>.
2. Click **Add new site → Import an existing project** and connect your GitHub repo.
3. In **Build settings**:
   - Build command: *(leave empty — it's static)*
   - Publish directory: `public/website`
4. Click **Deploy site**.
5. Your site is live at `https://<random>.netlify.app`.
6. For a custom domain: **Domain management → Add custom domain**.

---

## Option C — Vercel (free tier)

1. Sign up at <https://vercel.com>.
2. Click **Add New Project** → import your GitHub repo.
3. In **Build & Output Settings**:
   - Framework preset: **Other**
   - Output directory: `public/website`
4. Click **Deploy**.

---

## After deployment — update app config

Open `src/lib/app-config.ts` and set `websiteUrl` to your deployed URL:

```ts
websiteUrl: "https://ccnews.app",
```

The About page, Contact page, and Settings screen all read from this config and will automatically link to the live site.

---

## Google Play submission checklist

After deploying, complete these steps in the Google Play Console:

- [ ] Add the website URL to **App content → App details → Website**
- [ ] Add `contact@ccnews.app` to **App content → App details → Email**
- [ ] In the resubmission notes, state:  
  *"Added About Us, Contact Us, and Authors & Publishers screens in-app. Added static website with Privacy Policy, Terms, and contact information. Full publication date and source are now displayed on every article."*

