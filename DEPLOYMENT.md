# Deployment Guide

This guide covers deploying your School Attendance Management System to various platforms.

## Table of Contents
- [Vercel (Recommended)](#vercel-recommended)
- [Netlify](#netlify)
- [AWS Amplify](#aws-amplify)
- [Docker](#docker)
- [Environment Variables](#environment-variables)

---

## Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications.

### Prerequisites
- GitHub/GitLab/Bitbucket account
- Vercel account (free tier available)

### Steps

1. **Push to Git Repository**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

2. **Import to Vercel**
- Go to [vercel.com](https://vercel.com)
- Click "New Project"
- Import your Git repository
- Vercel auto-detects Next.js

3. **Configure Environment Variables**
- Add `NEXT_PUBLIC_API_URL` in Vercel dashboard
- Go to Project Settings → Environment Variables
- Add your production API URL

4. **Deploy**
- Click "Deploy"
- Vercel builds and deploys automatically
- Get your production URL: `https://your-app.vercel.app`

### Custom Domain
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed
4. SSL certificate is automatic

### Automatic Deployments
- Every push to `main` branch triggers deployment
- Preview deployments for pull requests
- Rollback to previous deployments anytime

---

## Netlify

### Steps

1. **Build Configuration**

Create `netlify.toml`:
```toml
[build]
  command = "pnpm build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

2. **Deploy via Netlify CLI**
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Initialize
netlify init

# Deploy
netlify deploy --prod
```

3. **Or Deploy via Git**
- Connect your Git repository
- Set build command: `pnpm build`
- Set publish directory: `.next`
- Add environment variables

---

## AWS Amplify

### Steps

1. **Install Amplify CLI**
```bash
npm install -g @aws-amplify/cli
amplify configure
```

2. **Initialize Amplify**
```bash
amplify init
```

3. **Add Hosting**
```bash
amplify add hosting
# Choose: Hosting with Amplify Console
```

4. **Deploy**
```bash
amplify publish
```

5. **Configure Environment Variables**
- Go to AWS Amplify Console
- Select your app
- Environment variables → Manage variables
- Add `NEXT_PUBLIC_API_URL`

---

## Docker

### Dockerfile

Create `Dockerfile`:
```dockerfile
FROM node:20-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install dependencies
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install --frozen-lockfile

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

ENV NEXT_TELEMETRY_DISABLED 1

RUN npm install -g pnpm && pnpm build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production
ENV NEXT_TELEMETRY_DISABLED 1

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

### Docker Compose

Create `docker-compose.yml`:
```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
    restart: unless-stopped
```

### Build and Run
```bash
# Build image
docker build -t attendance-system .

# Run container
docker run -p 3000:3000 \
  -e NEXT_PUBLIC_API_URL=https://your-api.workers.dev \
  attendance-system

# Or use docker-compose
docker-compose up -d
```

---

## Environment Variables

### Required Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_URL` | Backend API URL | `https://api.example.com` |

### Optional Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `NEXT_PUBLIC_GA_ID` | Google Analytics ID | `G-XXXXXXXXXX` |
| `NEXT_PUBLIC_SENTRY_DSN` | Sentry error tracking | `https://xxx@sentry.io/xxx` |

### Setting Environment Variables

**Vercel:**
```bash
vercel env add NEXT_PUBLIC_API_URL production
```

**Netlify:**
```bash
netlify env:set NEXT_PUBLIC_API_URL "https://api.example.com"
```

**Docker:**
```bash
docker run -e NEXT_PUBLIC_API_URL="https://api.example.com" ...
```

---

## Pre-Deployment Checklist

- [ ] All environment variables configured
- [ ] Backend API is deployed and accessible
- [ ] Build succeeds locally (`pnpm build`)
- [ ] No TypeScript errors (`pnpm type-check`)
- [ ] No linting errors (`pnpm lint`)
- [ ] Test authentication flow
- [ ] Test all CRUD operations
- [ ] Test on mobile devices
- [ ] Configure custom domain (optional)
- [ ] Set up SSL certificate
- [ ] Configure CORS on backend
- [ ] Set up monitoring (Sentry, etc.)

---

## Post-Deployment

### Monitoring

**Vercel Analytics:**
- Automatically enabled
- View in Vercel dashboard

**Custom Monitoring:**
```typescript
// Add to src/app/layout.tsx
import { useEffect } from 'react';

useEffect(() => {
  // Google Analytics
  if (process.env.NEXT_PUBLIC_GA_ID) {
    // Add GA script
  }
  
  // Sentry
  if (process.env.NEXT_PUBLIC_SENTRY_DSN) {
    // Initialize Sentry
  }
}, []);
```

### Performance Optimization

1. **Enable Image Optimization**
   - Already configured in Next.js
   - Use `next/image` component

2. **Enable Caching**
   - Vercel automatically caches static assets
   - Configure cache headers if needed

3. **Analyze Bundle Size**
```bash
pnpm build
# Check .next/analyze output
```

### Security

1. **HTTPS Only**
   - Enforced by default on Vercel/Netlify
   - Configure for custom deployments

2. **Environment Variables**
   - Never commit `.env.local`
   - Use platform-specific secret management

3. **CORS Configuration**
   - Configure backend to allow your domain
   - Don't use wildcard `*` in production

### Backup Strategy

1. **Database Backups**
   - Configure automatic backups on Cloudflare D1
   - Export data regularly

2. **Code Backups**
   - Git repository is your backup
   - Tag releases: `git tag v1.0.0`

---

## Troubleshooting

### Build Fails

**Error: Module not found**
```bash
# Clear cache and reinstall
rm -rf .next node_modules
pnpm install
pnpm build
```

**Error: TypeScript errors**
```bash
# Check types
pnpm type-check

# Fix errors or temporarily disable
# (not recommended for production)
```

### Runtime Errors

**API Connection Failed**
- Check `NEXT_PUBLIC_API_URL` is set correctly
- Verify backend is accessible
- Check CORS configuration

**Authentication Issues**
- Clear browser storage
- Check token expiration
- Verify backend auth endpoints

### Performance Issues

**Slow Page Load**
- Enable Next.js Image Optimization
- Use dynamic imports for large components
- Implement code splitting

**High Memory Usage**
- Increase Node.js memory limit
- Optimize large data queries
- Implement pagination

---

## Scaling

### Horizontal Scaling

**Vercel:**
- Automatic scaling
- No configuration needed

**Docker/Kubernetes:**
```yaml
# kubernetes-deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: attendance-system
spec:
  replicas: 3
  selector:
    matchLabels:
      app: attendance-system
  template:
    metadata:
      labels:
        app: attendance-system
    spec:
      containers:
      - name: app
        image: attendance-system:latest
        ports:
        - containerPort: 3000
```

### Database Scaling

- Cloudflare D1 scales automatically
- Consider read replicas for high traffic
- Implement caching (Redis)

---

## CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
          
      - name: Install pnpm
        run: npm install -g pnpm
        
      - name: Install dependencies
        run: pnpm install
        
      - name: Type check
        run: pnpm type-check
        
      - name: Lint
        run: pnpm lint
        
      - name: Build
        run: pnpm build
        env:
          NEXT_PUBLIC_API_URL: ${{ secrets.API_URL }}
          
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

---

## Support

For deployment issues:
- Check [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- Open an issue on GitHub
- Email: support@attendease.com

---

**Congratulations!** Your School Attendance Management System is now deployed! 🎉
