# Lakshmi Prabha K — Portfolio Website

A responsive portfolio built with plain HTML, CSS and JavaScript (no installs, no paid services).

```
lakshmi-prabha-portfolio/
├── index.html      ← page structure (all sections)
├── style.css       ← colours, fonts, layout, animations
├── script.js       ← YOUR CONTENT (top) + site features (bottom)
└── assets/
    ├── profile.jpg
    ├── school.jpg
    ├── college.webp
    ├── resume.pdf
    └── certificate PDFs (any names you like)
```

---

## STEP 1 — Open the project in VS Code

1. Extract the ZIP (right-click → **Extract All**).
2. Open **VS Code** → **File → Open Folder…** → choose `lakshmi-prabha-portfolio`.
3. You'll see `index.html`, `style.css`, `script.js` and the `assets` folder on the left.

## STEP 2 — Your photos and PDFs (already added)

Everything is **already inside `assets`**: your profile photo (`profile.jpg`, `profile-square.jpg`), `college.webp`, `school.jpg`, `resume.pdf` and all certificate PDFs. Nothing to add.

To replace a file later (e.g. a new résumé), drop the new file into `assets` with the **same name** — the site picks it up automatically.

> Tip: names are case-sensitive on Netlify. `Profile.JPG` ≠ `profile.jpg`.
> If your college photo is a `.jpg`, either rename the file or change `college.webp` to `college.jpg` in `index.html`.

Until a photo is added, the site shows a soft beige placeholder so nothing looks broken.

## STEP 3 — Your details (already filled in)

Your internships, certificates, Feastify description, Women Welfare Club and contact links are already filled in from your résumé. All of them live at the **top of `script.js`**:

- `PROJECTS` — your projects (Feastify has an empty `tech: []` you can fill in later)
- `INTERNSHIPS` — your internships
- `CERTIFICATES` — your certificates and their PDF files
- `ACTIVITIES` — clubs and achievements
- `CONTACT` — your email, LinkedIn and GitHub

**To add something new later** (a project, certificate or internship), copy one `{ ... },` block in the right list, paste it underneath, and change the text. For a new certificate, put its PDF in `assets` first and use that filename in `file:`.

## STEP 4 — Run it on your laptop

**Easiest:** double-click `index.html` — it opens in your browser.

**Better (auto-refresh):**
1. In VS Code, click the **Extensions** icon (four squares) on the left.
2. Search **Live Server** (by Ritwick Dey) → **Install**.
3. Right-click `index.html` → **Open with Live Server**.
4. Every time you save a file, the browser refreshes by itself.

## STEP 5 — Upload to GitHub

1. Create a free account at **github.com** (if you don't have one).
2. Install **Git** from **git-scm.com** (keep all default options) and restart VS Code.
3. In VS Code, click the **Source Control** icon (the branch symbol) on the left.
4. Click **Publish to GitHub** (or "Initialize Repository" first, then "Publish Branch").
5. Sign in to GitHub when asked, choose **Public repository**, and name it `lakshmi-prabha-portfolio`.
6. Done — refresh your GitHub profile and the repository will be there.

*If VS Code asks for a commit message, type something like `First version of portfolio` and press ✔ Commit.*

## STEP 6 — Connect GitHub to Netlify

1. Go to **netlify.com** → **Sign up** → choose **Sign up with GitHub**.
2. Click **Add new site → Import an existing project**.
3. Choose **GitHub**, allow access, and select `lakshmi-prabha-portfolio`.

## STEP 7 — Deploy

1. On the settings screen, leave **Build command** empty and set **Publish directory** to `.` (or leave it empty).
2. Click **Deploy**. In under a minute you get a link like `random-name-123.netlify.app`.
3. Optional: **Site configuration → Change site name** → e.g. `lakshmiprabha` → your link becomes `lakshmiprabha.netlify.app`.

## STEP 8 — Update the site whenever you change something

1. Edit and save files in VS Code.
2. Go to **Source Control** → type a message (e.g. `Added new certificate`) → click **✔ Commit**.
3. Click **Sync Changes** (or **Push**).
4. Netlify notices the change and updates your live site automatically in about a minute.

---

### What moves on the page
- **Loading screen** with your initials
- **Constellation particles** that drift, link up with fine lines and move away from your mouse
- **Aurora light** slowly shifting behind everything, plus drifting blobs and a fine grain texture
- **Floating shapes** in the hero: rings, sparkles and little coffee beans
- **Name reveal** letter by letter (hover a letter for a wiggle), and **typewriter words** under your title
- **Orbiting sparkle** around your photo frame
- **Count-up stats**, a **scrolling skills ribbon**, **3D tilt cards** with a light shine, a **mouse glow**, and a **scroll progress bar**

Phones get a lighter version (no mouse effects, fewer particles) so it stays smooth. Visitors who turn on "reduce motion" in their device settings get a calm version automatically.

To change the typewriter words, edit `ROTATING_WORDS` at the top of `script.js`. To change the stats, edit the `data-count` numbers in `index.html`.

### Changing colours
All colours are at the top of `style.css` under `:root`. Change a value there and it updates everywhere.

### Checklist before sharing
- [ ] Download Resume button opens your résumé
- [ ] Each View Certificate button opens the right PDF
- [ ] Contact links work
- [ ] Checked on your phone (open the Netlify link)
