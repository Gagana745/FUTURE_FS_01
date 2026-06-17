# Personal Portfolio — Gagana K

A clean, responsive, professional portfolio website showcasing your skills, projects, and experience. Built with **React + Vite** (frontend) and **Express.js** (contact form backend).

**Live Demo:** *(Deploy and add link here)*  
**GitHub:** *(Add your repository link here)*

---

## About This Project

This portfolio serves as your **digital resume + proof of work** for recruiters, clients, and hiring managers. It includes:

- ✅ Professional homepage with hero section
- ✅ Interactive projects showcase
- ✅ About/resume section with skills
- ✅ Working contact form with email notifications
- ✅ Responsive design (mobile & desktop)
- ✅ Modern, clean UI with dark theme
- ✅ Resume PDF download (local & deployed)

---

## Tech Stack

### Frontend
- **React 18** — component-based UI
- **Vite 8** — lightning-fast dev server & bundler
- **CSS** — responsive, dark-themed styling
- **Axios** — HTTP client for API calls

### Backend
- **Express.js** — simple REST API server
- **Nodemailer** — email notifications from contact form
- **CORS** — cross-origin request handling
- **dotenv** — environment variable management

---

## Project Structure

```
FUTURE_01/
├── src/
│   ├── components/
│   │   ├── Header.jsx        (navigation bar)
│   │   ├── Home.jsx          (hero section)
│   │   ├── Projects.jsx      (project cards)
│   │   ├── About.jsx         (resume & skills)
│   │   └── Contact.jsx       (contact form)
│   ├── App.jsx               (main component)
│   ├── main.jsx              (React entry)
│   └── styles.css            (global styles)
├── server/
│   ├── index.js              (Express API)
│   └── .env.example          (environment template)
├── public/
│   └── Gagana_K_Resume.pdf   (your resume)
├── index.html                (HTML template)
├── vite.config.js            (Vite config)
├── package.json              (dependencies)
└── README.md                 (this file)
```

---

## Quick Start

### 1. Clone & Install

```powershell
cd FUTURE_01
npm install
```

### 2. Configure Contact Form (Optional)

Copy the environment template:

```powershell
Copy-Item server\.env.example -Destination server\.env
```

Edit `server/.env` and add your email settings:

```env
CONTACT_EMAIL=your-email@gmail.com
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
PORT=4000
```

**Gmail Setup:** Use an [App Password](https://myaccount.google.com/apppasswords) instead of your actual password for security.

### 3. Run Locally

Start development server (frontend on port 5173, backend on port 4000):

```powershell
npm run start
```

Visit **http://localhost:5173** in your browser.

### 4. Build for Production

```powershell
npm run build
```

Output: `dist/` folder (ready for deployment)

---

## Customization Guide

### Update Your Info

**1. Homepage (Hero Section)**  
Edit `src/components/Home.jsx`:
- Replace "Hi, I'm Gagana" with your name
- Update the tagline
- Buttons already link to Projects and Resume

**2. Add Your Projects**  
Edit `src/components/Projects.jsx`:

```jsx
const sampleProjects = [
  {
    title: 'E-Commerce Platform',
    description: 'Full-stack MERN app with Stripe payments. React, Node, MongoDB.'
    // Add: link, image, tech array, etc.
  },
  // Add more projects...
]
```

**3. Update Skills & About**  
Edit `src/components/About.jsx`:
- Update skills list
- Add interests, education, experience
- Resume download link works automatically

**4. Change Colors/Theme**  
Edit `src/styles.css` — modify CSS variables:

```css
:root {
  --bg: #0f1724;           /* background */
  --card: #0b1220;         /* card background */
  --muted: #9aa4b2;        /* muted text */
  --accent: #38bdf8;       /* accent/buttons */
}
```

---

## Contact Form Setup

The contact form (`src/components/Contact.jsx`) sends emails via the Express backend.

### Without Email (Local Dev Only)

If you skip `server/.env`, the API will fail but you can still test the form UI.

### With Email (Recommended)

#### Option 1: Gmail (Free, Recommended)

1. Go to [Google Account → App Passwords](https://myaccount.google.com/apppasswords)
2. Generate an App Password for "Mail"
3. Copy the 16-character password to `server/.env`
4. Contact form will send emails to your inbox

#### Option 2: SendGrid / Mailgun / Other SMTP

Update `server/.env` with your provider's SMTP details.

---

## Deployment

### Option 1: Vercel (Recommended — Free)

1. Push your code to GitHub
2. Connect repo to [Vercel](https://vercel.com)
3. Set environment variables in Vercel dashboard
4. Deploy (automatic on push)

**Note:** Vercel serverless doesn't support long-running Node processes. Use [Vercel Functions](https://vercel.com/docs/functions) for the API or deploy the backend separately.

### Option 2: Netlify (Free Frontend)

1. Build: `npm run build`
2. Connect `dist/` folder to [Netlify](https://netlify.com)
3. For contact form, use Netlify Forms or host backend elsewhere

### Option 3: GitHub Pages (Free, Static Only)

1. Update `vite.config.js` to set `base: '/repo-name/'`
2. Run: `npm run build`
3. Deploy `dist/` folder to GitHub Pages
4. *(Backend API not available)*

### Option 4: Self-Hosted (DigitalOcean, AWS, Heroku)

1. Build frontend: `npm run build`
2. Deploy `dist/` to web server
3. Deploy `server/` as Node.js app
4. Set environment variables on server

---

## Resume Handling

- **Local Dev:** Resume at `/Gagana_K_Resume.pdf` (served from `public/`)
- **After Build:** Automatically included in `dist/`
- **Rename:** Change filename in `public/` and update links in components

---

## Features & Next Steps

### Current Features
- Responsive design (mobile/tablet/desktop)
- Dark theme with accent colors
- Contact form with validation
- Resume PDF download
- SEO-friendly HTML structure

### Future Enhancements
- Blog section with markdown posts
- Dark/light mode toggle
- Project filtering by technology
- Analytics (Google Analytics, Plausible)
- Newsletter signup
- Animations & transitions

---

## Scripts

```powershell
npm run dev              # Start dev server (frontend)
npm run server           # Start Express backend
npm run start            # Run both concurrently
npm run build            # Build for production
npm run preview          # Preview production build
```

---

## File Explanations

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main app component, imports all sections |
| `src/components/Header.jsx` | Navigation bar |
| `src/components/Home.jsx` | Hero section with CTA buttons |
| `src/components/Projects.jsx` | Project showcase grid |
| `src/components/About.jsx` | Skills, resume, bio |
| `src/components/Contact.jsx` | Form + email integration |
| `src/styles.css` | Global styles, responsive design |
| `server/index.js` | Express API, contact form endpoint |
| `public/` | Static files served as-is (resume, images, etc.) |

---

## Troubleshooting

### Dev server won't start
```powershell
npm install
npm run start
```

### Contact form not sending emails
- Check `server/.env` exists and has correct SMTP settings
- Test email: go to http://localhost:5173#contact and try sending
- Check terminal for error messages from Express backend

### Resume PDF not showing
- Ensure `public/Gagana_K_Resume.pdf` exists
- Check browser console for 404 errors
- For deployment, file must be in `public/` before `npm run build`

### CORS errors
- Frontend runs on port 5173, backend on 4000 → CORS is enabled
- If deploying, update `server/index.js` CORS whitelist

---

## License

This is your personal portfolio — use it freely. Share with friends, modify freely.

---

## Contact & Support

**Questions about the portfolio?**  
- Check the code comments in `src/` and `server/`
- File an issue or ask in Discord/Slack

**Ready to deploy?**  
- Follow the Deployment section above
- Add your live link to the top of this README

---

**Last Updated:** June 2026  
**Built with:** React + Vite + Express
