# The Saga Foundation - Maintenance Guide

Quick reference for common maintenance tasks and seasonal updates.

---

## Seasonal Tasks

### January - New Application Cycle Begins
- [ ] Update "How to Get Started" section with 2026 application opening date
- [ ] Verify Overfelt High School partnership is active
- [ ] Test the contact form end-to-end

### May - Scholarship Award Preparation
- [ ] Coordinate with Overfelt School Committee on winning recipient
- [ ] Prepare announcement for alumni section
- [ ] Update "Alumni" section with new award winner story (optional)

### June - Annual Review
- [ ] Review form submissions from past year
- [ ] Update website with any new information
- [ ] Archive old application cycle details
- [ ] Test all functionality (forms, links, images)

### December - Year-End Planning
- [ ] Review site traffic via Netlify analytics
- [ ] Plan for next year's updates
- [ ] Update copyright year in footer

---

## Common Updates

### Adding a New Alumni Story

1. **Get the story** from the alumnus (name, class year, career, how Overfelt helped)
2. **Edit `src/App.tsx`** → Find "Calling All Overfelt Alumni" section
3. **Add testimonial card** following this pattern:
   ```jsx
   <div className="p-6 bg-slate-700 rounded-lg">
     <p className="text-slate-300 mb-4">"Their quote about success..."</p>
     <p className="font-serif text-lg text-slate-100">Name, Class Year • Career</p>
   </div>
   ```
4. **Push to GitHub** → Site updates automatically

### Changing Scholarship Amount

⚠️ **This is a significant change!** Coordinate with Franklin Templeton DAF before updating.

1. **Edit `src/App.tsx`** → Search for "1,000"
2. **Update all instances:**
   - Hero section CTA text
   - Scholarship section award amount
   - Any other references
3. **Update README.md** with new amount
4. **Push to GitHub**

### Updating Application Deadline

1. **Edit `src/App.tsx`** → Find "How to Get Started" section
2. **Update date references** (e.g., "early 2026")
3. **Push to GitHub**

### Correcting Information

1. **Make edits to `src/App.tsx`**
2. **Rebuild locally:** `npm run build`
3. **Test:** `npm run dev`
4. **Push to GitHub**

---

## Troubleshooting Checklist

### Site is Blank or Won't Load

```
1. Go to Netlify Dashboard
2. Check "Deploys" tab → look for Failed builds
3. Click on failed deploy → scroll to "Build Log"
4. Read error message → common issues below
```

**Common Build Errors:**

| Error | Fix |
|-------|-----|
| `Cannot find module 'react'` | Run `npm install` locally, then push |
| `TypeScript error in src/App.tsx` | Fix syntax errors in the file, rebuild |
| `Image URL not found` | Verify GitHub repo is public; check URL in App.tsx |
| `VITE build failed` | Run `npm run build` locally to see full error |

### Form Submissions Not Arriving

1. **Check Netlify Dashboard → Forms tab**
   - Do you see submissions there?
   - If YES → Email notifications may not be configured
   - If NO → Form may not be submitting correctly

2. **If no submissions in Netlify:**
   - Verify `data-netlify="true"` in `index.html`
   - Redeploy by pushing a small change to GitHub
   - Test form again

3. **If submissions appear but no email:**
   - Go to Site Settings → Build & deploy → Post-processing
   - Add Email notification with your address

### Images Not Showing

- **Verify GitHub URLs** in `src/App.tsx` are correct
- **Check GitHub repo is Public** (not Private)
- **Wait 5 minutes** for cache refresh
- **Hard refresh browser:** Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)

---

## Before Major Changes

**Backup Checklist:**

1. **Save current code locally**
   ```bash
   git status  # Check what's uncommitted
   git commit -m "Backup before major changes"
   ```

2. **Test changes locally**
   ```bash
   npm run dev
   ```

3. **Build for production**
   ```bash
   npm run build
   ```

4. **Push to GitHub when confident**
   ```bash
   git push origin main
   ```

---

## Monitoring Health

### Monthly Check-In

- [ ] Visit [thesagafoundation.org](https://thesagafoundation.org) and spot-check it looks right
- [ ] Check Netlify dashboard for any failed deployments
- [ ] Review form submissions (any spam or issues?)
- [ ] Verify all links work (internal links, external links)

### Annual Full Audit

- [ ] Review all content for accuracy
- [ ] Test form on mobile & desktop
- [ ] Check images load correctly
- [ ] Verify all CTAs point to correct destinations
- [ ] Test on Chrome, Safari, Firefox

---

## Escalation Contacts

| Issue | Contact | Notes |
|-------|---------|-------|
| Application process questions | Overfelt High School | Check partnership MOU |
| Fund/donation questions | Franklin Templeton | DAF administrator |
| Technical issues | Ian Sagabaen | Check Netlify dashboard first |

---

## Version History

- **v1.0** (June 2026) - Initial launch
  - Hero, Story, Scholarship, Transparency, Contact, Alumni sections
  - Netlify Forms integration
  - GitHub + Netlify auto-deploy
  - Contact form with success state

---

**Next Review Date:** December 2026
