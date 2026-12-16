# SQMUSIC official website

React Router 7 + Vite + Tailwind CSS, deployed as a static site to GitHub Pages.

## Local development

```bash
npm ci
npm run dev
npm run build
npm run preview
```

The production website is generated in `build/client`. The build also copies
`index.html` to `404.html` for GitHub Pages client-side route fallback.

## Deployment

GitHub Actions deploys the `build/client` directory automatically when changes
are pushed to `main`. In **Settings → Pages**, select **GitHub Actions** as the
deployment source. Keep the custom domain configured in GitHub Pages and the
matching `CNAME` file in the repository root.

## Appwrite note

The site uses the Appwrite REST helper in `app/appwrite.ts`. Check the Appwrite
project's CORS and collection permissions before using the editor. Do not treat
client-side credentials or browser-side checks as secure authentication.
