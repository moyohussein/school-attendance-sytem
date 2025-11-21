# Quick Start Guide

Get your School Attendance Management System up and running in 5 minutes!

## Prerequisites

- Node.js 18+ installed
- pnpm (recommended) or npm
- Backend API running (Cloudflare Workers)

## Step 1: Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd school-attendance-system

# Install dependencies
pnpm install
```

## Step 2: Configure Environment

```bash
# Copy the example environment file
cp .env.example .env.local

# Edit .env.local and add your API URL
NEXT_PUBLIC_API_URL=https://your-api-url.workers.dev
```

## Step 3: Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Step 4: Test the Application

### Landing Page
- Visit `http://localhost:3000`
- Explore features, pricing, and FAQ sections

### Register as School Owner
1. Click "Get Started" or "Sign Up"
2. Fill in:
   - Your name
   - Email
   - School name
   - Password (min 8 characters)
3. Click "Create Account"

### Login
1. Go to `/auth/login`
2. Enter your credentials
3. You'll be redirected to the Owner Dashboard

## Default Routes

### Public Routes
- `/` - Landing page
- `/auth/login` - Login page
- `/auth/register` - Registration page

### Owner Routes (after login as owner)
- `/dashboard/owner` - Dashboard overview
- `/dashboard/owner/classes` - Manage classes
- `/dashboard/owner/students` - Manage students
- `/dashboard/owner/teachers` - Manage teachers
- `/dashboard/owner/attendance` - View attendance
- `/dashboard/owner/analytics` - Analytics & reports
- `/dashboard/owner/subscription` - Subscription management
- `/dashboard/owner/settings` - School settings

### Teacher Routes (after login as teacher)
- `/dashboard/teacher` - Teacher dashboard
- `/dashboard/teacher/classes` - My classes
- `/dashboard/teacher/attendance` - Mark attendance
- `/dashboard/teacher/profile` - My profile

### Admin Routes (after login as admin)
- `/dashboard/admin` - Admin dashboard
- `/dashboard/admin/schools` - Manage schools
- `/dashboard/admin/stats` - System statistics

## Features to Test

### 1. Class Management
- Create a new class
- Edit class details
- Delete a class
- View class students

### 2. Student Management
- Add students manually
- Search and filter students
- Edit student information
- View student attendance history

### 3. Teacher Management
- Invite teachers via email
- View pending invitations
- Manage teacher permissions

### 4. Attendance Marking (Teacher)
- Select a class
- Choose date
- Mark students as Present/Absent/Late
- Use "Mark All Present" for quick entry
- Submit attendance

### 5. Analytics (Owner)
- View weekly attendance trends
- Check class performance
- Export reports

### 6. Subscription Management
- View current plan
- Compare plans
- Upgrade/downgrade

## Offline Mode

The app supports offline attendance marking:

1. Teacher marks attendance while offline
2. Records are stored locally
3. Auto-syncs when connection returns

## Troubleshooting

### Port Already in Use
```bash
# Use a different port
pnpm dev -- -p 3001
```

### API Connection Issues
- Check `.env.local` has correct API URL
- Ensure backend is running
- Check browser console for errors

### Build Errors
```bash
# Clear cache and reinstall
rm -rf .next node_modules
pnpm install
pnpm dev
```

### TypeScript Errors
```bash
# Check for type errors
pnpm tsc --noEmit
```

## Production Build

```bash
# Build for production
pnpm build

# Start production server
pnpm start
```

## Next Steps

1. **Customize Branding**
   - Update colors in `tailwind.config.js`
   - Replace logo in landing page
   - Update metadata in `src/app/layout.tsx`

2. **Connect Real Backend**
   - Update API endpoints in `src/lib/api/endpoints.ts`
   - Test all CRUD operations
   - Verify authentication flow

3. **Add Features**
   - Email notifications
   - SMS alerts
   - Parent portal
   - Mobile app

4. **Deploy**
   - Vercel (recommended)
   - Netlify
   - AWS Amplify
   - Your own server

## Support

- Documentation: See `PROJECT_README.md`
- Issues: Open a GitHub issue
- Email: support@attendease.com

## Demo Credentials

If your backend has demo data:

**Owner Account:**
- Email: owner@demo.com
- Password: demo1234

**Teacher Account:**
- Email: teacher@demo.com
- Password: demo1234

---

Happy coding! 🚀
