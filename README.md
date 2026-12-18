# Ankita Makade — Portfolio (React + JavaScript)

Portfolio website for **Ankita Makade**, Senior React Native & Mobile Application Developer, built using **React 19** and **JavaScript**.

## Local Development

```bash
npm install
npm run dev
```

Build for production (`dist/` folder):

```bash
npm run build
```

## Free Deployment Options

Because `vite.config.js` sets `base: './'`, the `dist/` build works out-of-the-box on every major free static hosting provider:

1. **Vercel (Recommended — Free):**
   - Push this repo to GitHub and import it at https://vercel.com/new (or run `npx vercel --prod`).
   - Build command: `npm run build` | Output directory: `dist`

2. **Netlify (Free):**
   - Drag and drop the generated `dist/` folder at https://app.netlify.com/drop, or connect your GitHub repo (`npm run build` -> `dist`).

3. **GitHub Pages (Free):**
   - A GitHub Actions workflow is pre-configured at `.github/workflows/deploy.yml`.
   - Push to `main`, then in GitHub **Settings → Pages → Source**, select **GitHub Actions**.

4. **Cloudflare Pages (Free):**
   - Connect your GitHub repo in Cloudflare Pages with build command `npm run build` and output directory `dist`.
