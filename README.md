# One Blessed World (`oneblessedworld.com`)

Built with **Astro**, **Tailwind CSS** (*Himalayan Mist* theme + Full Banner hero), **Decap CMS** (`/admin`), and ready for **$0/month hosting on Cloudflare Pages**.

## Deploy to Cloudflare Pages
1. Go to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Select the `oneblessedworld` GitHub repository.
3. Use these build settings:
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Click **Save and Deploy**, then add your custom domain `oneblessedworld.com` under **Custom domains**.

## Writing Posts, Adding Products, Courses & Images
- **Visual Editor:** Visit `https://oneblessedworld.com/admin/` (configure GitHub OAuth in Cloudflare or Decap CMS to log in directly from the browser).
- **Direct Markdown:** All content lives in `src/content/`:
  - `src/content/journal/` — Blog posts & spiritual articles
  - `src/content/services/` — 1:1 sessions & booking links (Cal.com)
  - `src/content/courses/` — Education & certifications
  - `src/content/products/` — Ayurveda & spiritual store items (Razorpay/Stripe payment links)
- **Images:** Stored in `public/images/`.

## Local Development
```bash
npm install
npm run dev
npm run build
```
