# Deploying KIHOON OS

The dashboard config lives in `user-data/conf.yml` and is copied to the site root at build time.

## Published site

- URL: https://mynameiskey0816.github.io/dashy/
- Branch served by GitHub Pages: `gh-pages` (contains only the built static files)

## Build locally

```bash
yarn install --frozen-lockfile
DASHY_BASE_PATH=/dashy/ yarn build
cp dist/index.html dist/404.html   # SPA fallback for history-mode routes
touch dist/.nojekyll
```

`dist/` contains the whole site. `.env.production` points the app at `/dashy/conf.yml`.

## Publish manually

```bash
git worktree add -b gh-pages ../dashy-gh-pages
rsync -a --delete --exclude .git dist/ ../dashy-gh-pages/
cd ../dashy-gh-pages && git add -A && git commit -m "Deploy site" && git push origin gh-pages
```

## Automatic deploy

`.github/workflows/deploy-pages.yml` (in this folder when added with a token that has the
`workflows` permission) builds and publishes on every push to `master` that touches the
config or source.

## Notes

- GitHub Pages serves static files only. Server-side features of Dashy (status checks,
  system-info widget, config manager, basic auth) are unavailable; the dashboard itself,
  widgets that call public APIs, and the web search bar all work.
- Because the config is a static file, edits made in the UI are not persisted. Change
  `user-data/conf.yml`, rebuild, and redeploy.
