# Khenda Adventures — Setup Guide

This guide takes you from zero to a live, editable website. It's written for the Khenda Adventures owner so that **you** can keep the site running yourself — no web developer required.

There are two kinds of readers here:

- **Owner** — You keep the site updated. Jump to [Part 3: How you edit the website](#part-3--how-you-edit-the-website-owner-guide).
- **Developer / initial setup** — Do Part 1 and Part 2 first.

---

## Part 1 — Create accounts (one-time, ~15 minutes)

You need three free accounts. Keep your passwords somewhere safe.

### 1.1 Sanity (your content editor)

1. Go to **https://www.sanity.io/manage** and sign up (Google login works).
2. Click **Create new project**.
   - Project name: `Khenda Adventures`
   - Dataset: `production` (accept the default)
   - Template: **Clean project** (no starter)
3. When the project is created, copy two things from the top of the page:
   - **Project ID** (looks like: `abc123de`)
   - **Dataset name** (will be `production`)
4. Go to the **API** tab → **CORS origins** → **Add CORS origin**.
   - URL: `http://localhost:3000` — check "Allow credentials" — Save.
   - Later when you deploy, add your live URL too (e.g. `https://khendaadventures.com`).

### 1.2 Resend (sends the inquiry emails)

1. Go to **https://resend.com** and sign up.
2. Go to **API Keys** → **Create API Key**.
   - Name: `Khenda Adventures Website`
   - Permission: **Sending access**
   - Copy the key (starts with `re_`). **You can only see it once.**
3. (Optional, recommended later) Under **Domains**, add and verify `khendaadventures.com` so emails come from your own domain instead of Resend's default.

### 1.3 Vercel (hosts the website)

1. Go to **https://vercel.com** and sign up with GitHub.
2. You'll come back here in Part 2 to deploy the site.

---

## Part 2 — First-time install & deploy (developer, ~20 minutes)

### 2.1 Install dependencies

In a terminal, from the project folder:

```bash
pnpm install
# or: npm install
```

### 2.2 Fill in environment variables

```bash
cp .env.local.example .env.local
```

Open `.env.local` in a text editor and paste in the values you collected in Part 1:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=abc123de          # From Sanity
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01

RESEND_API_KEY=re_xxxxxxxxxxxxxxxx              # From Resend
INQUIRY_TO_EMAIL=khendaadventure@gmail.com
INQUIRY_FROM_EMAIL=Khenda Adventures <onboarding@resend.dev>
```

### 2.3 Run locally and log into the Studio

```bash
pnpm dev
```

Open **http://localhost:3000** — the site appears with placeholder content (the original photos and text).

Now open **http://localhost:3000/studio** — the first time, log in with the same email you used for Sanity. You're now editing the website.

### 2.4 Create the starter content

Inside Studio, on the left sidebar:

1. **Site Settings** — click "Create" and fill in the top fields (hero headline, WhatsApp number, contact email, social links, wilderness stat numbers). Save.
2. **Trips (Adventures)** — click "Create" once per trip. Upload a photo, fill in price, duration, difficulty, description. Save.
3. **Guides** — one document per guide. Upload photo, name, bio. Save.
4. **Guest Reviews** — one per review.
5. **Booked Dates** — add any dates that are already booked so they show as blocked on the calendar.

As soon as you save each item, it appears on the live site within ~60 seconds (the front page re-fetches every minute).

### 2.5 Deploy to Vercel

1. Push this folder to a GitHub repo (any name).
2. In Vercel, click **New Project** → **Import** the GitHub repo.
3. When Vercel asks for environment variables, paste in the same values from `.env.local`.
4. Click **Deploy**.
5. Once deployed, **go back to Sanity → API → CORS origins** and add your Vercel URL (e.g. `https://khenda-adventures.vercel.app`) with "Allow credentials" checked.

Done. Your site is live at the Vercel URL. The owner can log in at `https://yoursite.com/studio` any time.

---

## Part 3 — How you edit the website (owner guide)

### Opening the editor

1. Go to **yoursite.com/studio** in any browser (works on phone too).
2. Sign in with your Google or email (same one as Sanity).
3. You'll see your dashboard.

### What each section does

| Section | What it is |
| --- | --- |
| **Site Settings** | The main settings — hero photo and text, contact info, WhatsApp number, social links, wilderness stats. Edit this ONE document. |
| **Trips (Adventures)** | One document per trip you offer. Shows on the "Choose Your River" section and the booking form. |
| **Guides** | Your team members. Shows in "Meet Your Guides". |
| **Guest Reviews** | Testimonials shown on the home page. |
| **Booked Dates** | Dates that are already booked. Guests will see these as blocked on the calendar. |

### Common tasks

**Change the WhatsApp number guests message:**
Site Settings → Contact Info → WhatsApp Number → Save. (Used everywhere on the site.)

**Add a new trip:**
Trips → Create → fill in name, price, duration, photo, description → make sure **Show on Home Page** is ON → Save.

**Block a date on the calendar:**
Booked Dates → Create → pick Start Date (and End Date if it's a multi-day booking) → add a short label so you remember who booked it → Save.

**Hide a guide temporarily (without deleting):**
Guides → pick the guide → turn **Show on Website** OFF → Save.

**Reorder trips or guides:**
Each has a **Display Order** number. Lower numbers show first. Use 10, 20, 30 so you can slot new ones in between.

**Add a review from a guest:**
Guest Reviews → Create → enter the guest's first name, country, country flag code (`us`, `in`, `bt`, etc.), photo, and the quote.

### How fast do changes show up?

About 60 seconds. The site re-fetches content every minute so the page loads fast for guests.

---

## Part 4 — Troubleshooting

**The inquiry form says "Email couldn't be sent":**
Check Resend → API Keys is still active, and that `RESEND_API_KEY` is set in Vercel → Settings → Environment Variables. Guests can still reach you via WhatsApp — the form opens WhatsApp automatically.

**Guests say the calendar shows the wrong booked dates:**
Open Studio → Booked Dates → check the start and end dates. Remember the end date is the *last* booked day, inclusive.

**The Studio won't open / says "Project not found":**
The `NEXT_PUBLIC_SANITY_PROJECT_ID` in your environment doesn't match your Sanity project. Double-check in Sanity → Manage.

**The inquiry emails stopped coming:**
Most likely Resend's free sandbox sender (`onboarding@resend.dev`) got flagged. Verify your own domain in Resend and change `INQUIRY_FROM_EMAIL` to `Khenda Adventures <bookings@yourdomain.com>`.

---

## Known limitations (future work)

- The individual guide detail pages (`/guides/[name]`) still use the original hardcoded bios. The guide card previews on the home page already come from Sanity. Migrating the detail pages is a small follow-up.
- Booked date entries are one per date range. If you have many bookings, you can create many entries — the site handles all of them.

---

## Credits

Built by **Will Stansill — Digital Nomad Development**.
https://v0-web-developer-portfolio-sandy.vercel.app/
