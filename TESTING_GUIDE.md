# Testing Guide - Quick Start

## Prerequisites Checklist

Before testing, ensure:
- [ ] Node.js 18+ installed
- [ ] Dependencies installed (`npm install`)
- [ ] `.env.local` file created with API URL
- [ ] Backend API is running (if available)

## Quick Start Testing

### 1. Start the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### 2. Test User Flow (Without Backend)

If your backend isn't ready yet, the app will still load but API calls will fail. You can test the UI:

#### Landing Page
- Navigate to `http://localhost:3000`
- Check that all sections load (Hero, Features, Pricing, FAQ)
- Click navigation links
- **Expected**: If logged in, should auto-redirect to dashboard

#### Registration Page
- Navigate to `/auth/register`
- Fill in the form:
  - Name: Test User
  - Email: test@example.com
  - Password: Test123!@#
  - School Name: Test School
- Click "Create Account"
- **Expected**: Error message (API not available) OR success + redirect to dashboard

#### Login Page
- Navigate to `/auth/login`
- Fill in credentials
- Click "Sign In"
- **Expected**: Error message (API not available) OR success + redirect to dashboard
- **Auto-redirect**: If already logged in, should redirect to dashboard immediately

### 3. Test User Flow (With Backend)

#### A. Register New School Owner

1. Go to `/auth/register`
2. Fill in all fields:
   ```
   Name: John Doe
   Email: john@testschool.com
   Password: SecurePass123!
   School Name: Test High School
   ```
3. Submit form
4. **Expected Results**:
   - Success message or redirect
   - Automatically logged in
   - Redirected to `/dashboard/owner`
   - Token stored in localStorage

#### B. Login as Owner

1. Go to `/auth/login`
2. Enter credentials from registration
3. Submit form
4. **Expected Results**:
   - Redirected to `/dashboard/owner`
   - See dashboard with stats
   - Sidebar shows owner menu items

#### C. Test Protected Routes

1. Open a new incognito/private window
2. Try to access `/dashboard/owner` directly
3. **Expected**: Redirect to `/auth/login`

4. Login and access `/dashboard/owner`
5. **Expected**: Dashboard loads successfully

#### D. Test Logout

1. While logged in, click logout button (in sidebar or header)
2. **Expected**:
   - Redirected to `/auth/login`
   - Token cleared from localStorage
   - Cannot access protected routes

#### E. Test Auto-Redirect

1. Login successfully
2. Try to navigate to `/auth/login` or `/auth/register`
3. **Expected**: Automatically redirected to dashboard

4. Try to navigate to `/` (landing page)
5. **Expected**: Automatically redirected to dashboard

### 4. Test Dashboard Features

#### Owner Dashboard (`/dashboard/owner`)

Test navigation to:
- [ ] Classes (`/dashboard/owner/classes`)
- [ ] Students (`/dashboard/owner/students`)
- [ ] Teachers (`/dashboard/owner/teachers`)
- [ ] Attendance (`/dashboard/owner/attendance`)
- [ ] Analytics (`/dashboard/owner/analytics`)
- [ ] Subscription (`/dashboard/owner/subscription`)
- [ ] Settings (`/dashboard/owner/settings`)

For each page, verify:
- Page loads without errors
- Layout is correct
- Sidebar highlights active page
- Data fetching states work (loading, error, success)

### 5. Test Role-Based Access

#### Create Test Users for Each Role

You'll need to create users with different roles via your backend:

**Owner** (already created during registration)
- Email: owner@test.com
- Should access: All owner routes

**Teacher** (invite via owner dashboard)
- Email: teacher@test.com
- Should access: Teacher routes only
- Should NOT access: Owner routes

**Admin** (create via backend)
- Email: admin@test.com
- Should access: Admin routes
- Should access: All schools

#### Test Access Control

1. Login as Teacher
2. Try to access `/dashboard/owner`
3. **Expected**: Redirect or access denied

4. Login as Owner
5. Try to access `/dashboard/teacher`
6. **Expected**: Redirect or access denied

### 6. Test Error Handling

#### Network Errors

1. Stop your backend API
2. Try to login
3. **Expected**: Error message displayed
4. **Expected**: No app crash

#### Invalid Credentials

1. Try to login with wrong password
2. **Expected**: "Invalid email or password" error
3. **Expected**: Form remains usable

#### Token Expiration

1. Login successfully
2. Manually expire token (edit in localStorage or wait for expiration)
3. Make an API call (navigate to a dashboard page)
4. **Expected**: Auto-logout and redirect to login

### 7. Browser Testing

Test in multiple browsers:
- [ ] Chrome/Edge
- [ ] Firefox
- [ ] Safari (if on Mac)

Test responsive design:
- [ ] Desktop (1920x1080)
- [ ] Tablet (768x1024)
- [ ] Mobile (375x667)

### 8. Performance Testing

#### Check Load Times

1. Open DevTools Network tab
2. Hard refresh the page (Ctrl+Shift+R)
3. Check:
   - [ ] Initial page load < 3s
   - [ ] No failed requests (except expected API calls)
   - [ ] No console errors

#### Check Bundle Size

```bash
npm run build
```

Check the output for bundle sizes. Look for:
- Main bundle < 500KB
- No duplicate dependencies
- Proper code splitting

### 9. Common Issues & Solutions

#### Issue: "Cannot reach API"
**Solution**: 
- Check `.env.local` has correct API URL
- Verify backend is running
- Check CORS settings on backend

#### Issue: "Token not persisting"
**Solution**:
- Clear localStorage: `localStorage.clear()`
- Check browser privacy settings
- Disable browser extensions that block storage

#### Issue: "Redirect loop"
**Solution**:
- Clear auth storage
- Check ProtectedRoute logic
- Verify role-based routing

#### Issue: "Build fails"
**Solution**:
```bash
rm -rf .next node_modules
npm install
npm run build
```

### 10. Testing Checklist

Before considering testing complete:

**Authentication**
- [ ] Can register new user
- [ ] Can login with credentials
- [ ] Can logout
- [ ] Token persists after refresh
- [ ] Auto-redirect when authenticated
- [ ] Protected routes redirect when not authenticated

**Dashboard**
- [ ] Owner dashboard loads
- [ ] All owner pages accessible
- [ ] Sidebar navigation works
- [ ] Stats display correctly

**UI/UX**
- [ ] No console errors
- [ ] Responsive on mobile
- [ ] Loading states work
- [ ] Error messages display
- [ ] Forms validate properly

**Performance**
- [ ] Pages load quickly
- [ ] No memory leaks
- [ ] Smooth navigation
- [ ] Build completes successfully

## Next Steps After Testing

Once local testing passes:

1. **Connect Real Backend**: Update API URL in `.env.local`
2. **Test with Real Data**: Create actual classes, students, teachers
3. **Test Bulk Operations**: Upload CSV files, bulk attendance
4. **Test Analytics**: Generate reports with real data
5. **Prepare for Deployment**: Update `.env.production`

## Getting Help

If you encounter issues:

1. Check browser console for errors
2. Check Network tab for failed requests
3. Verify environment variables are loaded
4. Review `SETUP_GUIDE.md` for configuration help
5. Check that backend API is responding correctly
