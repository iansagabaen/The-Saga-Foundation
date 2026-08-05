# The Saga Foundation

Official website for The Saga Foundation—a scholarship fund honoring the Sagabaen family legacy while supporting graduating seniors at Overfelt High School in East Side San Jose.

**Live Site:** [thesagafoundation.org](https://thesagafoundation.org)

---

## About The Saga Foundation

Founded by Ian Sagabaen (Overfelt High School, Class of 2001), The Saga Foundation provides:

- **$1,000 annual scholarship** for one graduating Overfelt High School senior
- **Mentorship** from seasoned professionals at leading technology firms
- **Open to all students** (with special mission to uplift Filipino American heritage)
- **Impartial selection** by the Overfelt School Committee

The foundation operates as a Donor Advised Fund through Franklin Templeton.

---

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Styling:** Tailwind CSS (utility-first)
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Build Tool:** Vite
- **Hosting:** Netlify (with GitHub integration)
- **Forms:** Netlify Forms (automatic submission handling)

---

## Project Structure

```
├── src/
│   ├── App.tsx           # Main component with all sections
│   ├── index.css         # Global styles & Tailwind imports
│   └── main.tsx          # Entry point
├── public/
│   └── logo.svg          # Saga Foundation logo
├── index.html            # HTML shell + form detection
├── package.json          # Dependencies & build scripts
├── vite.config.ts        # Vite configuration
└── tsconfig.json         # TypeScript configuration
```

---

## Local Development

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```
   The site will be available at `http://localhost:5173`

3. **Build for production:**
   ```bash
   npm run build
   ```

---

## Deployment

This site is **automatically deployed** via Netlify whenever you push to the `main` branch on GitHub.

### Deployment Checklist

1. **Make changes locally** and test with `npm run dev`
2. **Build locally** to verify: `npm run build`
3. **Push to GitHub:**
   ```bash
   git add .
   git commit -m "Your message"
   git push origin main
   ```
4. **Netlify deploys automatically** within 60 seconds
5. **Verify at** [thesagafoundation.org](https://thesagafoundation.org)

### Netlify Dashboard
- **URL:** https://app.netlify.com
- **Site:** sagafoundation
- **Build Command:** `npm run build`
- **Publish Directory:** `dist`

---

## Maintaining the Site

### Updating Content

All content is in `src/App.tsx`. Search for the section you want to edit:

- **Hero Section:** Mission statement & call-to-action
- **The Story:** Founder's background & inspiration
- **The Scholarship:** Award details, eligibility, benefits
- **Transparency:** Trust & governance information
- **Contact:** Inquiry form
- **Alumni:** Call for success stories
- **Footer:** Copyright & branding

### Updating the Logo

Replace `public/logo.svg` with your new logo file. The logo will automatically update site-wide.

### Updating Images

Images are loaded from GitHub URLs (stable, no tokens needed):
- Graduation photo: Hosted in GitHub repo
- Alumni photos: Hosted in GitHub repo

To change an image:
1. Upload the new image to your GitHub repo (`/main`)
2. Update the URL in `src/App.tsx`
3. Push to GitHub

---

## Form Submissions

The contact form is powered by **Netlify Forms**.

### How It Works
- Users fill out the inquiry form on the site
- Netlify automatically captures submissions
- Email notifications are sent to you

### Email Notifications Setup

1. **Log into Netlify Dashboard**
2. **Go to:** Site Settings → Build & deploy → Post-processing
3. **Add notification:** Email notification
   - Event: New form submission
   - Email: `iansagabaen@gmail.com`

### View Submissions
- **Netlify Dashboard:** Forms tab → scholarship-inquiry
- All submissions appear here with timestamps & details

---

## Common Maintenance Tasks

### Add a New Section
1. Open `src/App.tsx`
2. Add a new `<section>` component
3. Update navigation links in the header
4. Rebuild and push to GitHub

### Update Scholarship Details
- Edit the "Eligibility" section in `src/App.tsx`
- Update deadline/timeline information in the Contact section

### Change Colors/Theme
- Edit `src/index.css` for global styles
- Tailwind utilities in `src/App.tsx` control component colors

### Add Alumni Testimonials
- Expand the Alumni section in `src/App.tsx`
- Add new testimonial cards following the existing pattern

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| **Site shows blank page** | Check Netlify Deploys → look for build errors |
| **Form submissions not appearing** | Check Netlify Forms tab; verify email notifications are configured |
| **Images not loading** | Verify GitHub URLs are correct and repo is public |
| **Changes not live after pushing** | Wait 60 seconds; refresh page; check Netlify deploy status |

---

## Support & Questions

For issues or updates:
1. Check the Netlify dashboard (build logs, form submissions)
2. Review this README for common tasks
3. Contact: Ian Sagabaen (iansagabaen@gmail.com)

---

**Last Updated:** June 21, 2026
