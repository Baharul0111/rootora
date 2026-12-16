# ROOTORA ACADEMY — website demo

**Your Roots. Their Future.**
An international online academy for Indian languages (Assamese, Bengali, Hindi), Indian history, Indian geography and Indian culture & heritage — for children of Indian-origin families worldwide.

This is a **clickable demo** of the full platform: the public website plus **parent**, **student**, **teacher**, **academic expert** and **CEO/admin** dashboards, interactive alphabet lessons (with tracing), an interactive India map with a states & capitals quiz, admissions with placement assessment and demo payment, homework, monthly progress reports, receipts, complaints, notifications and an activity log.

**It is a demo, not the production product.** There is no server and no real database. Everything runs in the browser with sample data and is saved in the browser's local storage. No real payments, emails or video links are created. Use **Login → Demo accounts** or the **Demo** button (bottom-right) to switch roles, and **Reset demo data** to start again.

- Content (text, FAQ, policies, contact details) lives in `js/content.js`. Official email, WhatsApp and social links go in `R.CONTACT`.
- Alphabet vocabulary is in `js/learn-tools.js` and must be checked by the Academic Director before launch. Recorded pronunciation files can be added via `R.AUDIO`.
- Sample teacher profiles in the booking demo are fictional; real verified profiles are added from **Admin → Faculty Profiles**.

---

## 1. Run it on your MacBook Air

### Option A — just open it (easiest)
1. Unzip `rootora-demo.zip`.
2. Double-click **`index.html`**. It opens in Safari or Chrome. Done.

### Option B — run a tiny local server (recommended while editing)
macOS already includes Python 3, so open **Terminal** and type:

```bash
cd ~/Downloads/rootora-demo      # the unzipped folder
python3 -m http.server 8000
```

Then open **http://localhost:8000** in your browser. Press `Ctrl + C` in Terminal to stop the server.

> If macOS asks you to install the "command line developer tools" when you run `python3`, click **Install** and run the command again.

---

## 2. Put it on GitHub Pages (to share a link)

**Using the GitHub website (no Terminal needed):**
1. Sign in at https://github.com and click **New repository**. Name it, for example, `rootora-demo`, set it to **Public**, and click **Create repository**.
2. On the new repository page, click **uploading an existing file**.
3. Open the unzipped `rootora-demo` folder, select **everything inside it** (`index.html`, `css`, `js`, `.nojekyll`, `README.md`) and drag it into the browser. Then click **Commit changes**.
   - `.nojekyll` is a hidden file. In Finder, press `Cmd + Shift + .` to show hidden files. It's optional, but good to include.
4. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, then branch **main** and folder **/ (root)**. Click **Save**.
5. Wait about 1 minute and refresh the page. Your link appears at the top, for example:
   `https://YOUR-USERNAME.github.io/rootora-demo/`

**Using Terminal (git):**
```bash
cd ~/Downloads/rootora-demo
git init && git add . && git commit -m "Rootora demo"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/rootora-demo.git
git push -u origin main
```
Then do step 4 above.

The site uses `#/` links (for example `.../#/teachers`), so every page works on GitHub Pages without extra setup.

---

## 3. How to present the demo

Use the black **"Demo"** button in the **bottom-right corner** on any page to switch views instantly:

| View | Who | What to show |
|---|---|---|
| Visitor | Anyone | Public website, languages, teachers, timetable, pricing, about |
| **Priya Sen — Parent** | Learner dashboard (her child Aarav, 8) | Next class with countdown + **Join Google Meet**, progress, fees, certificates, inbox |
| **Moumita Das — Teacher** | Teacher dashboard (Bengali) | Schedule, "Needs your report", availability editor, students, earnings, Google Meet setup |
| **Rootora Admin** | Academy team | Overview, approve teachers, all classes, email log, contact messages |

**Demo accounts** (for the normal sign-in form). The password for all of them is **`demo1234`**:
- Parent: `priya@demo.rootora`
- Teacher: `moumita@teach.rootora`
- Admin: `admin@rootora.academy`

**A good 3-minute walkthrough**
1. **Home**: scroll through the hero, greetings, six signature features, festivals and the parent-dashboard preview.
2. **Teachers**: filter by language, then open **Moumita Das** and pick a day and time. All times are shown in *your* time zone.
3. Click **Book** and choose *Continue as demo parent*, then **Confirm**. You'll see the Google Meet link being created and invites being emailed, followed by confetti.
4. Click **View invite email**. It looks like a real Google Calendar invite, with a **Join with Google Meet** button.
5. Switch to **Moumita (Teacher)** using the Demo button. The new class is in her schedule, and the invite is in her inbox too.
6. In **Schedule → Mark & assess**, record attendance and reading, writing, listening and speaking scores. Then switch back to **Priya** and open **Progress & reports**.

**Reset:** Demo button → **Reset demo data**. This restores all sample data and adds a class that starts in about 8 minutes, so the **Join** button is live.
(The data also refreshes by itself after 3 days, so the demo never looks out of date.)

---

## What's new in v5

- **New navigation:** Home · About ▾ · Learn ▾ · Our Faculty · Pricing · Contact.
  - **About** menu: About Rootora · Our Vision & Mission · Founders & Leadership · Research & Academic Development.
  - **Learn** menu: Our Academic Programmes · Regional Languages & Culture · Indian History & Heritage · Global Timetable.
  - On phones, the same items appear in the full-screen menu.
- **Founders & Leadership** (`#/leadership`):
  - Each leader has a summary card: badge, name, title, focus areas, a two-line summary and a **Know more** button.
  - **Know more** opens a full profile page (`#/leadership/jabir-ahmed`, `#/leadership/marufa-mazumdar`, `#/leadership/niaz-ahmed`). It has the full biography, key responsibilities, an authority panel and links to the other leaders.
  - The home page and About page show the same summary cards.
- **Clear organisational authority** table (Position → Authority) on About and Leadership.
- **Our Vision & Mission:** vision statement, five mission promises, four values.
- **Indian History & Heritage** ("Roots of India"): a history timeline (Indus Valley → Republic Day), six learning themes and Meet Your Roots sessions.
- **Regional Languages & Culture:** the three language programmes plus the culture of Assam, Bengal and North India.
- **Research & Academic Development:**
  - The Assess → Review → Evaluate → Improve cycle.
  - Progress charts, labelled as sample data.
  - Research areas.
  - The research leadership card.
- **Our Faculty:** Language, Culture and Research teams, plus all teachers with filters.
- Certificates are now signed by Begum Marufa Mazumdar (Chief Academic Director) and Dr. Niaz Ahmed (Director, Research & Academic Evaluation).

**Please check before publishing:**
- Begum Marufa Mazumdar's biography was cut off in the screenshot after "monitors teaching". It currently ends "…monitors teaching quality across the academy."
- Dr. Niaz Ahmed's badge reads "Research & Evaluation". Salary details are not shown on the public site.
- The vision and mission wording is a draft.
- Leadership content lives in `js/data.js` → `R.LEADERS`. Edit it there.

## 4. What's included (mapped to the brief)

**Website pages:** Home · About Us (founders and leadership) · Academic Faculty (teacher profiles) · Courses (separate Hindi, Bengali and Assamese programmes) · Age Groups and learning levels · Admission (online registration) · Assessment (placement + monthly) · Global Timetable (shown in the parent's local time zone) · Pricing · Contact Us (international support).

**Six signature features:** Mother Tongue Programme · Roots of India · Meet Your Roots · Monthly Assessment (reading, writing, listening, speaking) · Global Student Community · Annual Heritage Certificate.

**Accounts and sign-in**
- Register as a **Parent/Learner** or a **Teacher**, with Google or with email and password. Then sign in.
- Learners choose "my child" or "myself", the child's name and age, the languages they want, and their time zone (detected automatically).
- Teachers who sign up with Google also grant Google Calendar access, so Meet links can be created for their classes.

**Booking and Google Meet**
- On a teacher's profile, a learner sees the teacher's real weekly availability converted to their own time zone. They pick a day and time, then confirm.
- The system creates a Google Meet link for both people and emails a Google-Calendar-style invite to the learner and the teacher.
- The free 30-minute placement class can be used once per learner. A class can be cancelled (both people get a cancellation email) and rated after it ends.

**Parent dashboard:** Home (next class with live countdown and Join button, 3 key numbers) · Classes (upcoming, past, teacher materials) · Progress (monthly reading / writing / listening / speaking with trend lines, teacher note, Heritage Certificate progress and preview) · Community (festival and Meet Your Roots events with RSVP) · Fees (plan, this month, test checkout) · Inbox · Settings.

**Teacher dashboard:** Home (setup steps, next class, earnings, rating, classes needing a report, weekly chart) · Schedule (attendance + 4-skill report form) · Weekly hours (tap/drag grid, US family hours marked) · Students · Materials · Profile (Google Calendar connection + editor with live preview) · Inbox.

**Admin dashboard:** Academy numbers · bookings per language · approve/suspend teachers · families · all classes · email log · contact messages.

**Design (v4 — studio style)**
- **Palette:** one palette everywhere, matched to the reference.
  - Warm off-white `#F3F0EC`, ink black `#111` and signature orange `#FF5A1F`.
  - Ember `#C2341B` and amber `#F29A2E` mark individual languages.
- **Font:** **Archivo**, using its *expanded* (stretched) width.
  - Ultra-bold wide caps for the hero ("SPEAK YOUR ROOTS.").
  - Extra-bold wide section titles with one orange phrase.
  - Wide small-caps labels with an orange dash.
  - Tiro fonts for Devanagari and Bengali/Assamese script.
- **Details that fill the space:**
  - Thin flowing lines across sections and faint outlined section numbers (01–05).
  - Dot grids and twinkling sparkles.
  - A spinning "Free placement class" badge and floating glass info cards ("Live now", "Class booked").
  - A scrolling outline-text band and hover shine on cards.
- **Graphs:**
  - Average-score area chart, attendance donut and skill bars (home page and parent dashboard).
  - Parent rating breakdown.
  - A 24-hour India ↔ your-time ribbon.
  - Classes-per-week chart (teacher) and classes-per-month chart (admin).
  - Charts draw themselves when they scroll into view.
- **Artwork, all drawn in code:**
  - A glossy black sphere with a native letter and orange ribbons.
  - A glossy black ring.
  - A parent and child walking towards the sun.
  - Studio teacher cards and script-word language cards.
- **Motion:** gentle and smooth everywhere. Animations switch off for people who have "Reduce motion" turned on.
- Fully responsive. On phones, the dashboards use a floating bottom tab bar.

---

## 5. What is simulated in this demo

| Feature | In this demo | In the live version |
|---|---|---|
| Database | Browser `localStorage` with sample data | Real database on the server |
| Google Sign-In | A look-alike account chooser | Google OAuth sign-in |
| Google Meet links | Realistic meeting codes. **Join** opens a fresh Google Meet | Google Calendar API creates one shared Meet room |
| Invite emails | Shown in the in-app **Inbox** and **Email log** | Sent by Google Calendar plus a branded Rootora email |
| Payments | Test checkout screen | Stripe (cards, Apple Pay) |

All people, reviews, numbers and teacher profiles are **sample data**. Replace them before going live. Also confirm the leadership titles and roles on the About page.

---

## 6. Editing content

| What | Where |
|---|---|
| Languages, features, levels, festivals, pricing, leadership | `js/data.js` (top of the file) |
| Sample teachers, families, classes, events | `js/data.js` → `TEACHERS`, `LEARNERS`, `seed()` |
| Colours, fonts, spacing | `css/app.css` → `:root` at the top |
| Artwork (sphere, ring, family, cards) | `js/ui.js` → `R.heroArt`, `R.knot`, `R.familyArt`, `R.portraitArt`, `R.langArt` |
| Charts & decorations | `js/ui.js` → `R.areaChart`, `R.donut`, `R.hbars`, `R.tzRibbon`, `R.spinBadge`, `R.band` |
| Colours | `css/app.css` → `:root` at the top (`--accent` is the orange) |
| Page layouts | `js/pages-public.js`, `js/pages-auth.js`, `js/pages-learner.js`, `js/pages-teacher.js` |

After editing `js/data.js`, click **Reset demo data** (or clear the site's storage) so your browser loads the new sample data.

## 7. Project structure

```
rootora-demo/
├── index.html            ← entry page
├── .nojekyll             ← tells GitHub Pages to serve files as-is
├── css/app.css           ← design system + all styles
└── js/
    ├── util.js           ← helpers, time-zone maths, modals, toasts
    ├── icons.js          ← hand-drawn icon set + logo
    ├── data.js           ← sample data + in-browser "backend"
    ├── ui.js             ← navigation, footer, cards, charts, email view
    ├── pages-public.js   ← public website + booking flow
    ├── pages-auth.js     ← sign in / register / Google (simulated)
    ├── pages-learner.js  ← dashboard shell + parent dashboard
    ├── pages-teacher.js  ← teacher + admin dashboards
    └── app.js            ← router and global actions
```

Supported browsers: current Safari, Chrome, Edge and Firefox, on Mac, Windows, iPhone and Android.
