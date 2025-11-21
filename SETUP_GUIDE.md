# Setup Guide - School Attendance System

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Backend API running (Cloudflare Workers or similar)

## 1. Environment Variables Setup

### Local Development

The `.env.local` file has been created with default values. Update it with your actual configuration:

```bash
# Edit .env.local
NEXT_PUBLIC_API_URL=http://localhost:8787  # Your local backend URL
```

### Production

Update `.env.production` before deploying:

```bash
NEXT_PUBLIC_API_URL=https://your-production-api.workers.dev
```

## 2. Install Dependencies

```bash
npm install
# or
yarn install
```

## 3. Authentication Configuration

The app uses JWT-based authentication with the following flow:

### Auth Store (Zustand + Persist)
- Token and user data are stored in localStorage
- Automatically persists across page refreshes
- Clears on logout or 401 responses

### Protected Routes
All dashboard routes are protected via the `ProtectedRoute` component.

### Role-Based Access
- **Owner**: Full access to school management
- **Teacher**: Access to assigned classes and attendance
- **Admin**: Platform-wide administration

## 4. API Integration

### Base Configuration
The API client is configured in `src/lib/api/fetcher.ts`:
- Automatic token injection
- 401 handling (auto-logout)
- Error handling
- Type-safe responses

### Available Endpoints
All endpoints are defined in `src/lib/api/endpoints.ts`:
- Auth: login, register, password reset
- Schools: CRUD operations
- Teachers: invite, manage
- Students: CRUD, bulk upload
- Classes: CRUD operations
- Attendance: mark, bulk mark, reports
- Analytics: overview, class, student stats
- Subscriptions: manage plans

## 5. Testing Locally

### Start Development Server

```bash
npm run dev
# or
yarn dev
```

The app will be available at `http://localhost:3000`

### Test Authentication Flow

1. **Register a new school owner**:
   - Navigate to `/auth/register`
   - Fill in school and owner details
   - Submit form

2. **Login**:
   - Navigate to `/auth/login`
   - Use registered credentials
   - Should redirect to `/dashboard/owner`

3. **Test Protected Routes**:
   - Try accessing `/dashboard/owner` without login
   - Should redirect to `/auth/login`

### Mock API for Testing (Optional)

If your backend isn't ready, you can create a mock API:

```typescript
// src/lib/api/mock.ts
export const mockApi = {
  login: async (credentials: LoginCredentials) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      token: 'mock-jwt-token',
      user: {
        id: '1',
        email: credentials.email,
        role: 'owner',
        name: 'Test User',
        schoolId: 'school-1',
      },
    };
  },
  // Add other mock endpoints as needed
};
```

## 6. Common Issues & Solutions

### Issue: API calls failing with CORS errors
**Solution**: Ensure your backend has CORS headers configured:
```javascript
headers: {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
}
```

### Issue: Token not persisting
**Solution**: Check browser localStorage. Clear it and try logging in again:
```javascript
localStorage.clear();
```

### Issue: 401 Unauthorized on every request
**Solution**: 
1. Check if token is being sent in headers
2. Verify backend JWT validation
3. Check token expiration

### Issue: Build errors
**Solution**: 
```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

## 7. Testing Checklist

- [ ] Environment variables loaded correctly
- [ ] Can register new user
- [ ] Can login with credentials
- [ ] Token persists after page refresh
- [ ] Protected routes redirect when not authenticated
- [ ] Can logout successfully
- [ ] Role-based routing works (owner/teacher/admin)
- [ ] API calls include Authorization header
- [ ] 401 responses trigger logout
- [ ] Error messages display correctly

## 8. Next Steps

Once local testing is complete:

1. **Connect Real Backend**: Update API URL to your deployed backend
2. **Add Error Tracking**: Configure Sentry for production monitoring
3. **Setup Analytics**: Add Google Analytics tracking
4. **Performance Testing**: Test with realistic data volumes
5. **Deploy**: Deploy to Vercel/Netlify/Cloudflare Pages

## 9. Development Tips

### Hot Reload
The dev server supports hot reload. Changes to components will reflect immediately.

### Type Safety
All API responses are typed. Use TypeScript to catch errors early:
```typescript
const { data } = useQuery({
  queryKey: ['students'],
  queryFn: () => studentApi.listStudents(schoolId),
});
// data is typed as Student[]
```

### React Query DevTools
Uncomment in `src/lib/providers/QueryProvider.tsx` to enable:
```typescript
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
```

### State Management
- Auth state: Zustand (`useAuthStore`)
- Server state: React Query (hooks in `src/lib/hooks/`)
- UI state: Zustand (`useUIStore`)

## 10. Support

For issues or questions:
1. Check the API documentation
2. Review error logs in browser console
3. Check Network tab for failed requests
4. Verify environment variables are loaded
