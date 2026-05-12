# Deployment Guide - VAHAN Landing Page

## Local Development

### Prerequisites
- Node.js 18+ installed
- pnpm installed (or npm/yarn)
- Git installed

### Setup
```bash
# Clone repository
git clone <your-repo-url>
cd vahan-rebuild

# Install dependencies
pnpm install

# Run development server
pnpm dev

# Server will start at http://localhost:3000
```

## GitHub Setup

### Create a New GitHub Repository

1. Go to https://github.com/new
2. Create repository with name: `vahan-rebuild` (or your preferred name)
3. Choose "Public" for public access
4. DO NOT initialize with README (we have one)
5. Click "Create repository"

### Push Code to GitHub

```bash
# Add remote origin (replace with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/vahan-rebuild.git

# Verify remote
git remote -v

# Push code to main branch
git branch -M main
git push -u origin main

# Verify on GitHub
# Visit: https://github.com/YOUR_USERNAME/vahan-rebuild
```

### Verify Git Structure
```bash
# Check commit history
git log --oneline

# Check remote
git remote -v

# List all commits
git log --pretty=format:"%h - %s" | head -20
```

Expected output:
- 9 total commits
- Latest: docs: Add comprehensive project README
- Initial: Initial commit: Add VAHAN landing page...

## Vercel Deployment

### Option 1: Deploy via Web (Recommended)

1. Go to https://vercel.com
2. Sign in (create account if needed)
3. Click "New Project"
4. Import your GitHub repository:
   - Paste repo URL: `https://github.com/YOUR_USERNAME/vahan-rebuild`
   - Or connect GitHub account and select repo
5. Configure project:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: ./
   - **Build Command**: `pnpm build`
   - **Output Directory**: `.next`
   - **Install Command**: `pnpm install`
6. Click "Deploy"
7. Wait for deployment to complete (~2-3 minutes)
8. Get your live URL: `https://vahan-rebuild.vercel.app`

### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy from project directory
cd /path/to/vahan-rebuild
vercel

# Follow prompts:
# - Link to existing project? (No)
# - Project name? vahan-rebuild
# - Framework? Next.js
# - Root directory? ./
# - Build command? pnpm build
```

## Production Build

### Local Production Testing
```bash
# Build production bundle
pnpm build

# Start production server
pnpm start

# Visit http://localhost:3000
```

### Environment Variables
Currently no environment variables needed. All data is hardcoded.

If you need to add them:
1. Create `.env.local` file in root:
```
NEXT_PUBLIC_API_URL=https://api.example.com
```

2. On Vercel:
   - Project Settings → Environment Variables
   - Add key-value pairs
   - Redeploy

## Continuous Deployment

### Automatic Deployments
Vercel automatically deploys when:
- Code is pushed to `main` branch
- Pull requests are created (preview deployments)

### Manual Deployments
```bash
# Trigger deployment via CLI
vercel --prod

# Or redeploy from Vercel dashboard
# Project → Deployments → Click "Redeploy"
```

## Domain Setup (Optional)

### Custom Domain on Vercel

1. Go to Vercel Dashboard → Project Settings → Domains
2. Enter your domain (e.g., vahan.example.com)
3. Add DNS records:
   - Type: CNAME
   - Name: vahan
   - Value: cname.vercel-dns.com
   - OR: Use Nameservers (easier)
4. Wait for DNS propagation (15-48 hours)

### Custom Domain Locally
Update `/etc/hosts` (Mac/Linux) or `C:\Windows\System32\drivers\etc\hosts` (Windows):
```
127.0.0.1 vahan.local
```

Then visit `http://vahan.local:3000` (requires running `pnpm dev`)

## Troubleshooting

### Build Fails
```bash
# Clear next cache
rm -rf .next

# Reinstall dependencies
rm -rf node_modules pnpm-lock.yaml
pnpm install

# Try building again
pnpm build
```

### Port 3000 Already in Use
```bash
# Kill process using port 3000
lsof -i :3000
kill -9 <PID>

# Or use different port
pnpm dev -p 3001
```

### Vercel Deployment Fails
1. Check build logs: Vercel Dashboard → Deployments → View Logs
2. Common issues:
   - Missing dependencies: Run `pnpm install`
   - Node version mismatch: Vercel uses Node 18+
   - Build command wrong: Should be `pnpm build` or `npm run build`

### TypeScript Errors
```bash
# Check types
pnpm tsc --noEmit

# Fix type issues
pnpm lint
```

## Performance Optimization

### Build Size
```bash
# Analyze bundle
pnpm build

# Check .next/static size
du -sh .next/static
```

### Caching
- Vercel automatically caches:
  - Static assets in CDN
  - Build artifacts
  - Images (via Next.js Image)

### Speed Testing
- Lighthouse: Chrome DevTools → Lighthouse
- PageSpeed: https://pagespeed.web.dev/
- GTmetrix: https://gtmetrix.com/

## Monitoring & Maintenance

### View Live Deployments
```bash
# List all deployments
vercel list

# View specific deployment
vercel inspect <deployment-url>
```

### Logs
```bash
# Stream logs from CLI
vercel logs

# Or view on dashboard
# Vercel Dashboard → Project → Deployments → Logs
```

### Updates
To update dependencies:
```bash
pnpm update
git add package.json pnpm-lock.yaml
git commit -m "chore: Update dependencies"
git push origin main
```

## Rollback

### Revert to Previous Version
```bash
# View commits
git log --oneline

# Revert to specific commit
git revert <commit-hash>
git push origin main

# Vercel will auto-redeploy
```

Or on Vercel Dashboard:
- Deployments → Click previous deployment → "Redeploy"

## Security Best Practices

1. **Environment Variables**: Never commit secrets
2. **API Keys**: Use Vercel Environment Variables
3. **HTTPS**: Automatic on Vercel
4. **CSP Headers**: Configure in next.config.mjs
5. **Rate Limiting**: Implement on API routes (if added)

## File Checklist

Ensure these files exist before deployment:
- ✅ package.json (with scripts)
- ✅ next.config.mjs
- ✅ tsconfig.json
- ✅ tailwind.config.ts
- ✅ postcss.config.mjs
- ✅ .gitignore
- ✅ app/layout.tsx
- ✅ app/page.tsx
- ✅ lib/i18n.ts
- ✅ lib/context.tsx
- ✅ components/ (all components)
- ✅ README.md

## Submission Checklist

Before submitting:
- ✅ Repository created on GitHub (public)
- ✅ All code pushed with 9+ commits
- ✅ Code deployed to Vercel
- ✅ Live URL working
- ✅ Form validation working
- ✅ Dropdowns cascading properly
- ✅ Multilingual switching works (ENG/HI)
- ✅ Font size controls work (A-/A+)
- ✅ Mobile responsive (tested)
- ✅ SUBMISSION.md documentation complete
- ✅ README.md included

## Final Steps

1. **Test Everything**
   - Visit live URL in multiple browsers
   - Test on mobile devices
   - Test language switching
   - Test form validation
   - Test dropdowns

2. **Gather Information**
   - GitHub repo URL: https://github.com/YOUR_USERNAME/vahan-rebuild
   - Vercel live URL: https://vahan-rebuild.vercel.app
   - Commit count: 9
   - Key features: Responsive, Multilingual, Form validation, Dropdowns

3. **Submit**
   - Fill submission form
   - Provide GitHub repo link
   - Provide Vercel deployment link
   - Explain approach (see SUBMISSION.md)

## Support

For issues during deployment:
- Vercel Docs: https://vercel.com/docs
- Next.js Docs: https://nextjs.org/docs
- Create GitHub Issue: https://github.com/YOUR_USERNAME/vahan-rebuild/issues

---

**Deployment successful when:**
- ✅ Live URL accessible
- ✅ No build errors
- ✅ All features working
- ✅ Responsive on mobile
- ✅ Console shows no errors
