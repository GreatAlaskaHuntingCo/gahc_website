# The Great Alaska Hunting Company website

The website for [greatalaskahuntingcompany.com](https://greatalaskahuntingcompany.com/):
plain HTML and CSS with a few lines of JavaScript, no build step.

- `site/` is the website itself. See `site/README.md` for the pages, pictures,
  forms and how to add a film.
- `.github/workflows/deploy-staging.yml` uploads `site/` to the staging
  subdomain on InMotion each time something is pushed to `main`. It only sends
  files that changed.
- `.github/workflows/deploy-live.yml` uploads `site/` to the live site. It
  only runs by hand, from `main`.

## Deploy

Staging: https://staging.greatalaskahuntingcompany.com/

The deploy logs in to InMotion with an FTP account that can only reach the
staging folder, so it can't change the live site. Its login is kept in the
repository secrets `FTP_SERVER`, `FTP_USERNAME` and `FTP_PASSWORD`.

On staging, `robots.txt` is swapped for one that keeps search engines out.

Live: https://greatalaskahuntingcompany.com/

The live upload uses its own FTP account for `public_html`, kept in the
secrets `LIVE_FTP_USERNAME` and `LIVE_FTP_PASSWORD` (same `FTP_SERVER`). It
never runs on a push: start it by hand from the Actions tab ("Deploy to live",
then "Run workflow"). It uses the real `robots.txt`, which lets search engines
in, and leaves anything else in `public_html` alone.

`site/.htaccess` sends http and www to https://greatalaskahuntingcompany.com,
points old WordPress addresses (like `/feed`) somewhere useful, marks
WordPress's admin addresses as gone, and shows `404.html` for missing pages.
