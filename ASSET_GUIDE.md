# Asset Guide — Dharun Vijay M. Portfolio

This portfolio automatically detects image and media files saved under `public/assets/` at dev/build time using the `portfolio-asset-manifest` Vite plugin in [`vite.config.ts`](vite.config.ts).

- **While an asset file is not yet present:** The UI renders a clean architectural placeholder frame showing the exact target path and dimensions (zero 404 console errors and zero broken `<img>` elements).
- **Once you save the file with the exact filename below:** The website automatically renders your image in place.

---

## 1. Profile Photographs

Folder: `public/assets/profile/`

| Filename | Recommended Dimensions | Aspect Ratio | Where It Appears |
| :--- | :--- | :--- | :--- |
| `dharun-profile.jpg` | `1200 × 1500 px` | `4:5` (Portrait) | Hero section layered portrait frame (`Hero.tsx`) |
| `dharun-about.jpg` | `1400 × 1050 px` | `4:3` (Landscape) | About section visual frame (`About.tsx`) |

---

## 2. Branding & Social Sharing

Folder: `public/assets/branding/`

| Filename | Recommended Dimensions | Format | Status / Where It Appears |
| :--- | :--- | :--- | :--- |
| `dv-favicon.svg` | `64 × 64` vector | SVG | **Included.** Original minimalist DV monogram favicon (`index.html`). |
| `portfolio-social-preview.jpg` | `1200 × 630 px` | JPG | Open Graph & Twitter/X link preview card (`index.html`). |
| `hero-loop.mp4` *(Optional)* | `1920 × 1080 px` (subtle, muted loop) | MP4 | Optional subtle background loop in Hero (`Hero.tsx`). The site works cleanly without it. |

---

## 3. Project 01 — TT Academy Manager

Folder: `public/assets/projects/tt-academy-manager/`

| Filename | Recommended Dimensions | Aspect Ratio | Where It Appears |
| :--- | :--- | :--- | :--- |
| `ttam-cover.jpg` | `1600 × 1000 px` | `16:10` | Project 01 primary large cover showcase |
| `ttam-dashboard.jpg` | `1440 × 900 px` | `16:10` | Project 01 screenshot strip — slot 01 |
| `ttam-feature-01.jpg` | `1280 × 800 px` | `16:10` | Project 01 screenshot strip — slot 02 |
| `ttam-feature-02.jpg` | `1280 × 800 px` | `16:10` | Project 01 screenshot strip — slot 03 |

---

## 4. Project 02 — J.A.R.V.I.S. (Private Showcase)

Folder: `public/assets/projects/jarvis/`

> **Security Reminder:** Only capture clean UI screenshots. Never include `.env` files, API keys (Groq / Fish Audio), local SQLite database contents, or personal credentials in any screenshot.

| Filename | Recommended Dimensions | Aspect Ratio | Where It Appears |
| :--- | :--- | :--- | :--- |
| `jarvis-cover.jpg` | `1600 × 1000 px` | `16:10` | Project 02 main interface showcase |
| `jarvis-dashboard.jpg` | `1440 × 900 px` | `16:10` | Project 02 screenshot strip — slot 01 |
| `jarvis-voice-interface.jpg` | `1440 × 900 px` | `16:10` | Project 02 screenshot strip — slot 02 |
| `jarvis-demo-thumbnail.jpg` | `1440 × 900 px` | `16:10` | Project 02 screenshot strip — slot 03 |

---

## 5. Project 03 — Checkmate

Folder: `public/assets/projects/checkmate/`

| Filename | Recommended Dimensions | Aspect Ratio | Where It Appears |
| :--- | :--- | :--- | :--- |
| `checkmate-cover.jpg` | `1600 × 1000 px` | `16:10` | Project 03 primary cover frame |
| `checkmate-interface.jpg` | `1440 × 900 px` | `16:10` | Project 03 gallery — screen 01 |
| `checkmate-feature-01.jpg` | `1280 × 800 px` | `16:10` | Project 03 gallery — screen 02 |

---

## 6. Project 04 — FutureMe Vault

Folder: `public/assets/projects/futureme-vault/`

| Filename | Recommended Dimensions | Aspect Ratio | Where It Appears |
| :--- | :--- | :--- | :--- |
| `futureme-cover.jpg` | `1600 × 1000 px` | `16:10` | Project 04 primary cover frame |
| `futureme-dashboard.jpg` | `1440 × 900 px` | `16:10` | Project 04 gallery — screen 01 |
| `futureme-feature-01.jpg` | `1280 × 800 px` | `16:10` | Project 04 gallery — screen 02 |

---

## 7. Achievements

Folder: `public/assets/achievements/`

| Filename | Recommended Dimensions | Aspect Ratio | Where It Appears |
| :--- | :--- | :--- | :--- |
| `cm-trophy-gold.jpg` | `1400 × 1050 px` | `4:3` | Achievements section (`Achievements.tsx`) |

---

## Optimization Tips Before Saving

1. Export `.jpg` screenshots and photos at **80–85% quality** (target under `300 KB` per image where possible).
2. Crop images close to the recommended aspect ratio so `object-fit: cover` frames the subject cleanly without cutting off UI controls or faces.
3. Restart `npm run dev` (or trigger a new `npm run build`) if adding files outside the active watcher, though dev mode watches `public/assets/` automatically.
