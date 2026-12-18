# Noman Javed — portfolio site

A one-page static site: plain HTML, CSS and JavaScript, no build step.

## Files
| File | What it is |
|---|---|
| `index.html` | The page: hero, numbers, services, about, contact. Edit text here. |
| `js/projects.js` | **All the games.** Edit this to add, remove or reorder cards. |
| `js/site.js` | Draws the cards and loads YouTube videos only on click. Rarely needs changes. |
| `css/style.css` | Look and feel. Colours are at the top (`:root`). |
| `files/Noman-Javed-Resume.pdf` | Resume linked from the page. |

## Common edits
- **Add a game:** copy one `{ ... }` block in `js/projects.js`, change its fields, keep the comma between blocks.
  `featured` = big cards, `also` = small row. Order in the file = order on the page.
- **Video on a card:** set `youtubeId` to the part after `watch?v=` in the YouTube link.
  No video? Leave `youtubeId` out; the card shows a coloured block (`color`) or an `image` (e.g. `"images/mmo.jpg"`).
- **Showreel:** `media/hero-showreel.mp4` in `index.html` (starts muted, sound button). To go back to YouTube, use
  `<div class="showreel video" data-youtube="ID">` instead.
- **Channel buttons** (SocialGames YouTube/TikTok) are under the hero video in `index.html`.
- New YouTube ids on cards must also be added to `ALLOWED_VIDEOS` in `site-tests/check-site.mjs`.
- **Colours:** change the variables at the top of `css/style.css`.

## Preview
Easiest: double-click `D:\career\portfolio\preview.cmd` — it starts a local server and opens the page.
Keep its window open; press F5 (or Ctrl+F5) after a change; close the window to stop.

Or double-click `index.html` (videos may not play), or run a local server from this folder:
```powershell
python -m http.server 8765 --bind 127.0.0.1
```
then open http://127.0.0.1:8765

## Put it online (GitHub Pages, free)
1. Create a GitHub account and a new public repo, e.g. `<username>.github.io`.
2. Copy **only the contents of this folder** into that repo and push it. (Never push the whole career folder.)
3. Repo → Settings → Pages → deploy from the `main` branch, root folder.
4. The site appears at `https://<username>.github.io/` within a minute or two.

Keep every file under 100 MB; put long videos on YouTube and use their id.
