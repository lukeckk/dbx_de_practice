# Databricks Data Engineer Professional Practice

Three exam-guide-aligned multiple-choice sets are in `practice-sets.json`. Each question includes an objective, answer, explanation, and official Databricks documentation URL. Open `index.html` through a local server to use the quiz UI and reveal explanations after answering.

```bash
python3 -m http.server 8000
```

Then visit [http://localhost:8000](http://localhost:8000). Question order is shuffled once per set on each page load and stays fixed until you reload.

## GitHub Pages

This repo is a static site. Push it to GitHub, then in the repository go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**. The workflow in `.github/workflows/pages.yml` publishes the site on every push to `main`. The live URL is `https://<user>.github.io/<repo>/`. The site must be in a public repository, or the account needs GitHub Pages on a private repo.
