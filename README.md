# The Great Alaska Hunting Company website

The website for [greatalaskahuntingcompany.com](https://greatalaskahuntingcompany.com/):
plain HTML and CSS with a few lines of JavaScript, no build step.

- `site/` is the website itself. See `site/README.md` for the pages, pictures,
  forms and how to add a film.
- `.github/workflows/deploy-staging.yml` uploads `site/` to the staging
  subdomain on InMotion each time something is pushed to `main`. It only sends
  files that changed.

## Deploy

Staging: https://staging.greatalaskahuntingcompany.com/

The deploy logs in to InMotion with an FTP account that can only reach the
staging folder, so it can't change the live site. Its login is kept in the
repository secrets `FTP_SERVER`, `FTP_USERNAME` and `FTP_PASSWORD`.

On staging, `robots.txt` is swapped for one that keeps search engines out.

Moving the live site from WordPress to these files is a separate step, done
only after a WordPress backup.
