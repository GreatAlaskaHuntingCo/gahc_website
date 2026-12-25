# The Great Alaska Hunting Company website

Plain HTML and CSS (plus a few lines of JavaScript for the phone menu).
No build step: upload the files as they are to the web host (InMotion) and it works.

Pages keep the same addresses as the old WordPress site, so links and search
results keep working:

| Page | Address | File |
|---|---|---|
| Home | `/` | `index.html` |
| Podcast | `/podcast/` | `podcast/index.html` |
| About | `/about/` | `about/index.html` |
| Merch | `/merch/` | `merch/index.html` |
| Films | `/films/` | `films/index.html` |
| Contact | `/contact/` | `contact/index.html` |
| Affiliate Disclosure | `/affiliate-disclosure/` | `affiliate-disclosure/index.html` (linked in every footer, next to the copyright) |

Other files: `assets/css/style.css` (all styling), `assets/js/main.js`
(phone menu and form placeholders), `assets/img/` (pictures),
`sitemap.xml` and `robots.txt` (for search engines).

The header and footer are written out in each of the 5 pages. If you change
one, change all 5.

## Adding a film to the Films page

The Films page lists hunt films only (no podcast episodes, gear or camping
videos). Each film is one `<article class="film-card">` block in
`films/index.html`, marked with a `<!-- FILM: ... -->` comment.

1. Copy one whole FILM block and paste it at the top of the list (newest first).
   On wider screens the films sit in two independent columns (left, right,
   left, right), so nothing else needs adjusting when you add one.
2. Change the video ID in all three places. The ID is the part after
   `watch?v=` in the YouTube address, for example `h_E8lADbbpo`.
3. Change the title, length, date and description.

The thumbnail comes from YouTube automatically (`i.ytimg.com/vi/<ID>/hqdefault.jpg`),
so there's no picture to upload.

## Preview on your computer

Open `index.html` in a browser. Links between pages work best through a small
local server, for example from this folder: `npx serve .` then open the
address it prints.

## Placeholders to fill

### Pictures

All placeholders are filled (Dec 19, 2026) with Moriah's files from Google
Drive ("GAHC Website Files" > "Pictures and assets"). Full-size originals are
kept outside the site in `gahc-website/assets/drive/`; the site uses smaller
copies so pages load fast.

| File in `assets/img/` | What it is | Made from |
|---|---|---|
| `logo-header.png` | Header logo (map + bear) | `Asset-2.png` |
| `logo-footer.png` | Footer logo (map + bear + name) | `Asset-1.png` |
| `favicon.png` | Browser tab icon | `Asset-2.png` on a square |
| `podcast-cover.jpg` | Podcast cover art, 600 px | `3D-Logo-mockup-...-1500px.png` |
| `studio.jpg` | Podcast studio photo, 1400 px | `Still-2024-12-28-160434_1.1.1.png` |
| `host-dalton.jpg` | Dalton's photo, 1000 px | `20240812_141143-...jpg` |
| `host-moe.jpg` | Moe's photo, 1000 px | `edd49cc2-...jpg` |
| `partner-initial-ascent.svg` | Initial Ascent logo (orange) | `IA LOGO.svg` |
| `partner-hammer-bullets.webp` | Hammer Bullets logo | `Hammer Logo.webp` |
| `platform-rss.png` | RSS logo | `rss_logo_icon_169778.png` |
| `platform-spotify.png` | Spotify logo | `Spotify_Full_Logo_RGB_Green.png` |
| `platform-youtube.png` | YouTube logo | `yt_logo_rgb_light.png` |
| `platform-apple-podcasts.png` | Apple Podcasts badge | `standard-black.png` |
| `background.jpg`, `background-phone.jpg`, `og-image.jpg` | Sheep camp photo | her sheep camp photo |

To change a picture, save the new one in `assets/img/` with the same file name.
Photos look sharpest at about twice the size they show on screen.

### Contact form

Connected (Dec 19, 2026). The Contact page form posts to `contact/send.php`,
a small PHP script on the InMotion hosting that emails each message to
info@greatalaskahuntingcompany.com, sent from website@greatalaskahuntingcompany.com
with the visitor's email as Reply-To, so pressing Reply answers them. No
outside service. The address is set at the top of `send.php`.

Spam checks, no sign-up needed: a hidden field people never see, at least 3
seconds on the page before sending, and at most 5 messages per visitor per
hour.

After changing `assets/js/main.js`, raise the `?v=` number on its `<script>`
line in all 6 pages so browsers and InMotion's cache load the new copy.

### Email signup

Hidden for now: the whole section is commented out in `index.html` until a
mailing-list service is set up. Once it's back but before it's connected, pressing Sign Up on Home shows "This form isn't connected
yet. Please email info@greatalaskahuntingcompany.com for now." To connect it,
set the form's `action="..."` to the mailing-list service's address and remove
`data-service="pending"` from the `<form>` tag in `index.html`. Options (free
plans change often): Kit, MailerLite, Mailchimp.

### Analytics

Cloudflare Web Analytics (free, no cookies, no banner needed). Its snippet sits
at the end of every page's `<head>`; copy it into any new page. Visitor numbers
show in the Cloudflare dashboard under Web Analytics.

## Style rule: drop shadows

The site uses drop shadows throughout, like the old site. Every card, photo,
button and round icon gets one. Use the shadow settings at the end of
`assets/css/style.css` (`--shadow-card`, `--shadow-image`, `--shadow-button`)
for anything new, so new pages keep the same look.

## Fonts

Loaded from Google Fonts: Source Sans 3 (headings), Open Sans (text) and
Cinzel (the header's company name, chosen to echo the logo's lettering).

## Deploy

Two GitHub Actions at the top of the repo copy these files to InMotion over
FTPS: `deploy-staging.yml` on every push to `main` (staging subdomain), and
`deploy-live.yml` only when started by hand (the live site). See the top-level
README for details.
