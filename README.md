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

## Updates tile on the home page

Add an entry at the top of `_data/changelog.yml` (date, kind, title, text).

## Other content

| What | Where |
|------|-------|
| Home intro and "Now" tile | `index.md`, `de/index.md` |
| CV | `_data/cv/cv.yml`, `_data/cv_de/cv.yml` |
| Publications | `_data/publications.yml` |
| Social links and email | `_data/settings.yml` |
| Menu and interface text (EN/DE) | `_data/i18n.yml` |
| Colours and layout | `assets/css/site.css` |

## How the site behaves

- **Day/Night:** Auto follows sunrise and sunset in the visitor's time zone (`assets/js/theme.js`).
  A visitor's own choice lasts until the next sunrise or sunset.
- **Colours:** white, grey `#808080` and black are fixed. The two accents follow the current
  weather in Trier (Open-Meteo), using two-colour combinations from Sanzo Wada's
  *A Dictionary of Color Combinations* (`assets/css/site.css`, `assets/js/site.js`).
- **RSS:** `/feed.xml` (all), `/feed/blog.xml`, `/feed/learning.xml`.

## Preview locally

```bash
bundle install
bundle exec jekyll serve
```
