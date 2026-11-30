# ifisam.github.io

Personal website of Iftakharul Islam, built with Jekyll and published by GitHub Pages.
Push to `main` and the site updates a minute or two later.

## Write a post

1. Create a Markdown file in **`_posts/blog/`** or **`_posts/learning/`**.
   The name must start with the date: `2026-12-01-my-title.md`.
   The folder sets the label (Blog or Learning) and the URL.
2. Start it with:

   ```markdown
   ---
   title: "My title"
   summary: "One sentence for the post list and the RSS feed."
   tags: [nlp, notes]
   ---

   Your text in Markdown…
   ```

3. Commit and push. That's it.

## Photos

Put a post's photos in `assets/posts/<date>-<name>/`, then **shrink them and remove their
GPS location before committing**:

```bash
python3 scripts/prepare-photos.py assets/posts/2026-12-01-my-trip/
```

In the post:

```markdown
![What the photo shows](/assets/posts/2026-12-01-my-trip/one.jpg)
*Caption: an italic line right under a photo becomes its caption.*

![Left photo](/assets/posts/2026-12-01-my-trip/two.jpg) ![Right photo](/assets/posts/2026-12-01-my-trip/three.jpg)
*Two photos on the same line sit side by side.*
```

## Other content

| What | Where |
|------|-------|
| Home: greeting, role line, bio, research interests | `index.md`, `de/index.md` |
| CV, including projects | `_data/cv/cv.yml`, `_data/cv_de/cv.yml` |
| Publications (authors, journal, year, BibTeX) | `_data/publications.yml` |
| Email, ORCID, GitHub, LinkedIn, Bluesky | `_data/settings.yml` |
| Menu and interface text (EN/DE) | `_data/i18n.yml` |
| Layout and type | `assets/css/site.css` |

## CV as PDF

The "CV (PDF)" links point to `assets/cv/`. After changing the CV, preview the site
locally and run `sh scripts/build-cv-pdf.sh` to print both PDFs again, then commit them.

## How the site behaves

- **Light/dark:** follows the visitor's device; the moon/sun icon flips it, and flipping
  back to the device's setting forgets the choice (`assets/js/theme.js`, `assets/js/site.js`).
- **Colours:** black and white only; grey is used for secondary text and hairlines.
- **RSS:** `/feed.xml` (all), `/feed/blog.xml`, `/feed/learning.xml`.

## Preview locally

```bash
bundle install
bundle exec jekyll serve
```
