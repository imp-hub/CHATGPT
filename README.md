# CHATGPT

## Wedding Invitation Website

This repository contains a mobile-first wedding invitation webpage with an envelope-open interaction and section-based scrolling flow.

## Local preview

Run the site locally:

```bash
python3 -m http.server 4173
```

Then open:

- `http://127.0.0.1:4173`
- `http://localhost:4173`

## Publish on a Git domain (GitHub Pages)

You can publish this site to a public Git domain like:

`https://<your-username>.github.io/<repo-name>/`

### Steps

1. Push this repository to GitHub.
2. Open **Settings → Pages** in your repository.
3. Under **Build and deployment**, choose:
   - **Source**: Deploy from a branch
   - **Branch**: `main` (or your default branch), folder `/ (root)`
4. Save and wait for deployment.
5. Open the generated domain URL from the Pages settings screen.

### Optional custom domain

If you own a domain, set it under **Settings → Pages → Custom domain** and configure DNS records as instructed by GitHub.

### Troubleshooting

- If the deployed page looks old, hard refresh the browser (`Ctrl/Cmd + Shift + R`).
- If assets fail to load, confirm the repository is public and Pages is enabled on the correct branch.
