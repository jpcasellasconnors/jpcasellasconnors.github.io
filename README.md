# John P. Casellas Connors — Academic Website

A static site in plain HTML, CSS, and JavaScript. There is no build step.

## Files

| File | What to edit |
|---|---|
| `index.html` | Bio, research themes, book, funding, media, teaching, contact |
| `publications.js` | The publication list. Copy a `{ ... }` block to add a paper |
| `styles.css` | Colors and fonts. Change `--accent` to re-theme |
| `cv.pdf` | Your CV. Replace this file when you update your CV |

**To do before launch:** in `index.html`, replace both `YOUR_ID` placeholders with your
Google Scholar user ID (it's the `user=` part of your profile URL). You can also add a headshot
as `photo.jpg` (see the comment in the hero section).

## Preview locally

Open `index.html` in a browser, or run `npx serve .` inside this folder.

## Publish with GitHub Pages (free; URL: `https://USERNAME.github.io`)

1. Create a repo at https://github.com/new named exactly **`USERNAME.github.io`**
   (use your GitHub username). Make it Public and don't add a README.
2. In Terminal, from inside this folder:
   ```bash
   git init
   git add .
   git commit -m "Launch academic website"
   git branch -M main
   git remote add origin https://github.com/USERNAME/USERNAME.github.io.git
   git push -u origin main
   ```
3. On GitHub, open the repo → **Settings → Pages**. Under "Build and deployment", choose
   **Deploy from a branch**, branch **main**, folder **/ (root)**, then click Save.
4. After a minute or two, the site will be live at `https://USERNAME.github.io`.

## Or deploy on Vercel

Sign in at vercel.com with GitHub, choose **Add New → Project**, import the repo, set the framework
preset to **Other**, and click Deploy.

## Updating

```bash
git add .
git commit -m "Add new paper"
git push
```
The live site updates automatically within a minute or two.

## Custom domain (optional)

Buy a domain (e.g. `casellasconnors.com`). Then add it under **Settings → Pages → Custom domain**
on GitHub (or **Settings → Domains** on Vercel) and follow the DNS instructions.
