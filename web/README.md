# Birthday Surprise — Netflix-style

A single-page Netflix-style experience: profile select → TUDUM intro → browse rows of "shows" → photo/video player → credits finale.

No build step. No npm. Just open `index.html`.

## How to preview locally

**Option A — double-click:**
Open `index.html` in your browser. (Some browsers block local audio/video over `file://`; if that happens, use Option B.)

**Option B — tiny local server (recommended):**
```bash
cd web
python3 -m http.server 8080
# then visit http://localhost:8080
```
Or with Node:
```bash
npx serve .
```

## Dev shortcuts (while testing)

- `Alt+1` → Profile select
- `Alt+2` → TUDUM intro
- `Alt+3` → Browse (home)
- `Alt+5` → Credits finale
- `Esc`  → exit the player

## How to customize

Everything she'll see is in **`content.js`**. Edit that file only.

1. **Her name + avatar**
   - `profiles[0].name` → her name
   - `profiles[0].avatar` → path to her photo, e.g. `assets/her.jpg`

2. **Hero banner**
   - `hero.title`, `hero.tagline`, `hero.description`
   - `hero.backgroundImage` → big landscape photo of you two

3. **Rows / episodes**
   - Each row has a `title` and `items[]`.
   - Each item is either:
     - **Slideshow:** `type: "slideshow"`, `photos: [{ src, caption }]`
     - **Video:**     `type: "video"`,      `videoSrc: "assets/videos/foo.mp4"`
   - `thumbnail` is the card image on the browse screen.

4. **TUDUM audio**
   - Drop the Netflix TUDUM sound at `assets/tudum.mp3`. It auto-plays during the intro.
   - If the file is missing, the visual still works.

5. **Credits**
   - `credits.title`, `credits.message`, `credits.cast[]`

## Drop your assets here

```
web/assets/
├── tudum.mp3              ← the iconic Netflix sound (you provide)
├── her.jpg                ← her profile photo
├── hero.jpg               ← big banner image
├── photos/
│   ├── ep1-a.jpg          ← organized however you like
│   ├── ep1-b.jpg
│   └── ...
├── videos/
│   ├── goofy.mp4
│   └── ...
└── music/
    └── song1.mp3          ← optional background music for slideshows
```

Then reference them in `content.js` as `assets/photos/ep1-a.jpg` etc.

## Deploying so she can open it on her phone

Easiest: **drag the `web/` folder onto [app.netlify.com/drop](https://app.netlify.com/drop)**. You'll get a public URL in seconds — text it to her.

Other options: GitHub Pages, Vercel, Cloudflare Pages. All free.

## File map

```
web/
├── index.html       all screens, hidden until active
├── styles.css       all the Netflix-style visuals
├── app.js           state machine: profile → intro → browse → watch → credits
├── content.js       👉 the ONE file you edit
└── assets/          your photos / videos / audio
```
