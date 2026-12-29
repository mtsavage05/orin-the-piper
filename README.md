# Orin the Piper (`orinthepiper.com`)

A clean, responsive static website hosted on **GitHub Pages** in an **Azure & Argent** palette (**Azure** `#0077C8` and **Argent** `#FFFFFF`) with automatic light/dark mode support.

## What's Included

- **`index.html`** — Home page (Hero, Explore cards, featured video preview, call to action, `MusicGroup` JSON-LD).
- **`about.html`** — About page (Bio, service area, occasions, and photo gallery with accessible swipe-enabled lightbox).
- **`videos.html`** — Videos page (Performance video grid with YouTube/Vimeo/MP4 modal player).
- **`booking.html`** — Booking & Rates page (Interactive travel + duration rate estimator synced to the booking form, message form, and optional calendar embed).
- **`404.html`** — Custom GitHub Pages not-found page (uses root-relative paths).
- **`styles.css`** — Azure & Argent styling, WCAG AA contrast fixes, light/dark themes, reduced-motion support, and responsive layouts.
- **`js/config.js`** — **The main file to edit** to update Orin's bio, photos, videos, rate tiers, contact details, and Web3Forms access key.
- **`js/app.js`** — Gallery lightbox (with keyboard + touch swipe), video embed player, interactive rate estimator, form validation & delivery, footer contact rendering, and theme toggle.
- **`assets/icons/`** & **`assets/og-image.png`** — Favicons, Apple touch icon, web manifest icons, and `1200×630` social share image.
- **`assets/photos/`** & **`assets/videos/`** — Folders for Orin's photos (host videos on YouTube/Vimeo rather than committing large MP4s to git).
- **`CNAME`**, **`.nojekyll`**, **`robots.txt`**, **`sitemap.xml`**, **`site.webmanifest`** — GitHub Pages custom domain, SEO, and PWA metadata files.

## 1. Preview Locally

From this folder, start a local static server:

```bash
python3 -m http.server 8000
```

Then open **http://localhost:8000** in your browser.

## 2. Finish Turning On Forms (Web3Forms)

`notifications.mode` in **`js/config.js`** is already pre-configured for **Web3Forms** (250 free submissions/month). While `accessKey` is blank, the live site safely displays *"Online Booking Coming Soon"* rather than throwing an error.

1. Go to [web3forms.com](https://web3forms.com) and request a free access key using Orin's chosen email address.
2. In your Web3Forms dashboard, restrict the allowed domain to **`orinthepiper.com`** (and optionally enable hCaptcha).
3. Paste the key into **`js/config.js`**:
   ```js
   notifications: {
     mode: "web3forms",
     accessKey: "YOUR_ACCESS_KEY",
     recipientLabel: "orin@example.com",
   }
   ```
4. Bump the `?v=` query parameter on `styles.css`, `js/config.js`, and `js/app.js` in the HTML files so returning visitors immediately load the updated config.
5. Push to `main`, wait for GitHub Pages to deploy, and send a real test submission for both forms (confirm Inbox delivery and Reply-To).

### Optional: Formspree or Live Calendar
- To switch to **Formspree**, set `notifications.mode: "formspree"` and fill in `notifications.endpoint`.
- To add live double-booking protection, create a free **Cal.com** or **Calendly** booking link and paste it into `bookingEmbedUrl` in `js/config.js`.

## 3. Add Orin's Real Content

Update **`js/config.js`**:

1. **Bio & Contact** — Update `aboutLead`, `aboutBody`, `aboutMeta`, `contact.email`, and confirm `contact.phone` / `tagline`. (The footer automatically displays clickable email and phone once configured.)
2. **Photos** — Compress images to WebP/JPEG (~1000px wide for hero, ~800–1200px for gallery), drop them into `assets/photos/`, and set each `src` path in `heroPhoto` and `photos`.
   - Hero portrait: `4:5` aspect ratio (vertical)
   - Gallery photos: `4:3` aspect ratio (horizontal)
3. **Videos** — In `videos`, set `type` to `"youtube"` (recommended — supports standard, `youtu.be`, `/shorts/`, `/live/`, and `/embed/` links) or `"vimeo"` (supports standard and unlisted `vimeo.com/<id>/<hash>` links). Avoid storing large MP4 files directly in the git repository (GitHub Pages has a 100 MB file limit and no adaptive streaming).
4. **Placeholder Cards** — Empty photo/video slots automatically render as non-clickable *"Coming Soon"* cards and become interactive lightboxes/players once real URLs are added. Also remove or update the *"coming soon"* section notes in `about.html` and `videos.html`.

## 4. Deployment (GitHub Pages + Custom Domain)

- Pushing to `main` deploys automatically to **GitHub Pages** for `orinthepiper.com` (configured via `CNAME` and `.nojekyll`).
- Confirm **Enforce HTTPS** is enabled in GitHub repository **Settings → Pages**.
- Confirm your DNS provider has `A` records for the apex domain, a `www` `CNAME` pointing to `mtsavage05.github.io`, and intact `MX`/`SPF`/`DKIM`/`DMARC` records for `@orinthepiper.com` email.
- Remember to bump `?v=20261228` on `styles.css`, `js/config.js`, and `js/app.js` whenever publishing updates so browsers fetch the latest files immediately.
