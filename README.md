# Orin the Piper (`orinthepiper.com`)

A clean, responsive website built in the **Phi Delta Theta** color palette (**Azure** `#0077C8` / Pantone 3005 C and **Argent** `#FFFFFF`), designed to work locally first and deploy easily when you're ready.

## What's Included

- **`index.html`** — Home page (Hero, Explore cards, featured video preview, call to action).
- **`about.html`** — About page (Bio, service area, occasions, and photo gallery with lightbox).
- **`videos.html`** — Videos page (Full performance video grid with modal player).
- **`booking.html`** — Booking & Rates page (Packages, booking request form, contact form, optional calendar embed).
- **`styles.css`** — Azure & Argent styling, responsive layout for phones, tablets, and desktops.
- **`js/config.js`** — **The one file to edit** to swap in Orin's bio, photos, videos, rates, contact info, and email notification settings.
- **`js/app.js`** — Interactive gallery lightbox, video player, package-to-booking autofill, form validation, demo inbox, and live submission handlers.
- **`contact.php`** — Optional email handler if you later host directly on SiteGround.
- **`assets/photos/`** & **`assets/videos/`** — Folders for Orin's real photos and video clips.

## 1. Preview Locally

From this folder, start a local static server:

```bash
python3 -m http.server 8000
```

Then open **http://localhost:8000** in your browser.

## 2. Add Orin's Real Content

Everything is controlled from **`js/config.js`**:

1. **Bio & Service Area** — Update `serviceAreaLabel`, `aboutLead`, `aboutBody`, `aboutMeta`, and `contact`.
2. **Photos** — Drop images into `assets/photos/` and set each `src` path in `heroPhoto` and `photos` (e.g., `"assets/photos/orin-hero.jpg"`).
   - Recommended hero portrait: `4:5` aspect ratio (vertical)
   - Recommended gallery photos: `4:3` aspect ratio (horizontal)
3. **Videos** — In `videos`, set `type` to:
   - `"youtube"` with a normal YouTube link (recommended — fastest loading!)
   - `"vimeo"` with a Vimeo link
   - `"mp4"` with a local file like `"assets/videos/sample.mp4"`
4. **Rates** — Edit the packages, prices, and included bullet points in `rates`. (Current numbers are clearly labeled sample placeholders.)

## 3. Turn On Real Notifications (When Ready)

Right now, `notifications.mode` is set to `"demo"` so you can test booking requests safely in your browser without sending emails. Every submission shows a preview of the exact notification Orin will receive.

When you want Orin to actually get notified by email (and optionally text/calendar), pick one option:

### Option A: Formspree (Easiest, free tier, works anywhere)
1. Create a free account at [formspree.io](https://formspree.io) and create a form pointing to Orin's email.
2. In `js/config.js`, set:
   ```js
   notifications: {
     mode: "formspree",
     endpoint: "https://formspree.io/f/YOUR_FORM_ID",
     recipientLabel: "orin@example.com",
   }
   ```

### Option B: Web3Forms (Free, no server)
1. Request a free access key at [web3forms.com](https://web3forms.com) using Orin's email.
2. In `js/config.js`, set:
   ```js
   notifications: {
     mode: "web3forms",
     accessKey: "YOUR_ACCESS_KEY",
     recipientLabel: "orin@example.com",
   }
   ```

### Option C: SiteGround PHP Mail (`contact.php`)
If you upload these files to SiteGround hosting:
1. Edit `$toEmail` and `$fromEmail` in `contact.php`.
2. Set `notifications.mode = "php"` in `js/config.js`.

### Bonus: Live Calendar Booking (Prevents Double-Booking)
If Orin wants visitors to pick directly from his open dates/times and get automatic email/SMS alerts, create a free **Cal.com** or **Calendly** page and paste the link into `bookingEmbedUrl` in `js/config.js`. It will automatically appear below the form.

## 4. Going Live Later (GoDaddy + SiteGround DNS)

When the site is approved and ready to launch:
- **Domain Registrar (GoDaddy):** Keep `orinthepiper.com` registered there; its nameservers already point to SiteGround.
- **If hosting on SiteGround:** Upload all files in this folder to `public_html/` in SiteGround Site Tools and enable free SSL (HTTPS). Because DNS is already on SiteGround, it goes live quickly.
- **If hosting on Cloudflare Pages / Netlify / GitHub Pages:** Deploy the folder there, then update the `A` / `CNAME` DNS records in **SiteGround Site Tools → Domain → DNS Zone Editor** (not GoDaddy, since SiteGround manages the DNS).
