# Dip Bhowmick — Portfolio

Personal portfolio website of **Dip Bhowmick**, ServiceNow Developer.

🌐 Live at **[dipbhowmick.com](https://dipbhowmick.com)**

## Built With

- [React 18](https://react.dev) + [Vite 6](https://vitejs.dev)
- [Tailwind CSS v4](https://tailwindcss.com) (CSS-first config via `@theme`, no `tailwind.config.js`)
- [react-icons](https://react-icons.github.io/react-icons) (Feather set)
- [Web3Forms](https://web3forms.com) for contact-form email delivery (no backend)

## Project Structure

```
dipbhowmick/
├── .github/workflows/deploy.yml   # GitHub Pages deploy on push to main
├── public/
│   ├── CNAME                      # custom domain for GitHub Pages
│   ├── Dip-Bhowmick-Resume.pdf    # downloadable resume (linked from About)
│   ├── favicon.svg                # DB monogram
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── Navbar.jsx             # sticky nav + light/dark theme toggle
│   │   ├── Hero.jsx               # typewriter roles, contact links
│   │   ├── About.jsx
│   │   ├── Skills.jsx             # 4 category cards
│   │   ├── Experience.jsx         # collapsible timeline cards
│   │   ├── Credentials.jsx        # certifications / education / awards
│   │   ├── Contact.jsx            # Web3Forms submission + contact cards
│   │   ├── Footer.jsx
│   │   └── Section.jsx            # shared <Section> / <SectionHeading> wrapper
│   ├── data.js                    # ALL site content (profile, skills, jobs, certs…)
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css                  # Tailwind v4 theme + semantic color tokens
├── index.html                     # fonts, OG meta tags, pre-paint theme script
└── vite.config.js
```

Content edits (name, phone, experience bullets, skills…) live in **`src/data.js`** — no component changes needed.

## Local Development

Requires **Node 18+**.

```bash
npm install
npm run dev       # dev server with HMR (http://localhost:5173)
npm run build     # production build → dist/
npm run preview   # serve the production build locally
```

## Theming (Light / Dark)

The site ships a **light/dark toggle** in the navbar.

- All colors are **semantic CSS custom-property tokens** defined in `src/index.css`
  (`--color-page`, `--color-card`, `--color-elevated`, `--color-line`, `--color-heading`,
  `--color-body`, `--color-muted`, `--color-faint`, `--color-accent`, `--color-accent-soft`).
  Dark values are the defaults; `html.light { … }` overrides them.
- Components use Tailwind utilities generated from those tokens (`bg-page`, `text-body`,
  `border-line`, `text-accent`, …), so every section adapts automatically.
- The chosen theme is saved in `localStorage` under the key `theme`. A tiny inline script
  in `index.html` applies the saved theme (or the OS `prefers-color-scheme`) **before first
  paint**, so there is no flash of the wrong theme.
- To rebrand, edit the token values in `src/index.css` only.
- Animations respect `prefers-reduced-motion`.

## Contact Form — Email Integration (Web3Forms)

The contact form sends real emails with **no backend** using
[Web3Forms](https://web3forms.com): submissions are POSTed to their API and delivered to
the inbox associated with the access key (`bhowmickdip8@gmail.com`).

How it works (`src/components/Contact.jsx`):

1. On submit, the form fields are collected into a `FormData`.
2. `access_key`, `subject` (`` `Portfolio contact from ${name}` ``) and `from_name` are appended.
3. `fetch('https://api.web3forms.com/submit', { method: 'POST', body: formData })`.
4. On `success: true` the form resets and an inline confirmation is shown; API errors and
   network failures surface an inline error message.

Configuration:

- The access key is the constant `WEB3FORMS_ACCESS_KEY` at the top of `src/components/Contact.jsx`.
  Web3Forms keys are designed to be public (client-side submissions), but you can rotate the
  key in the Web3Forms dashboard if it is ever abused.
- **Allowed domains:** Web3Forms validates the requesting origin against the *Website URL*
  allow-list in the dashboard. It is currently set to `localhost` for testing — after the
  site goes live, add/set it to `https://dipbhowmick.com`, otherwise the API returns 403.
- Spam protection (honeypot / reCAPTCHA) can be enabled from the Web3Forms dashboard
  without code changes.

## Deployment (GitHub Pages + custom domain)

Deployed on **GitHub Pages** at `dipbhowmick.com`, published by GitHub Actions on every push
to `main` (`.github/workflows/deploy.yml`: `npm ci` → `npm run build` → deploy `dist/`).

Setup:

1. `public/CNAME` contains `dipbhowmick.com` so Pages serves the custom domain.
2. In the repo: **Settings → Pages → Source: GitHub Actions**.
3. DNS in **Hostinger hPanel**:
   - `@` A records → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www` CNAME → `<your-username>.github.io`
4. Enable **Enforce HTTPS** in Pages settings once DNS propagates.

SEO: `robots.txt`, `sitemap.xml`, and Open Graph meta tags ship in `public/` and `index.html`.