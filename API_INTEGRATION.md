# API Integration Guide

This document describes how the frontend integrates with the Cloudflare Workers backend.

## Table of Contents
- [Architecture](#architecture)
- [Authentication](#authentication)
- [API Client](#api-client)
- [React Query Hooks](#react-query-hooks)
- [Error Handling](#error-handling)
- [Offline Support](#offline-support)

---

## Architecture

```
┌─────────────────┐
│   Next.js App   │
│   (Frontend)    │
└────────┬────────┘
         │
         │ HTTPS/JSON
         │
┌────────▼────────┐
│  API Fetcher    │
│  (src/lib/api)  │
└────────┬────────┘
         │
         │ Bearer Token
         │
┌────────▼────────┐
│ Cloudflare      │
│ Workers API     │
│ (Backend)       │
└────────┬────────┘
         │
┌────────▼────────┐
│  Cloudflare D1  │
│   (Database)    │
└─────────────────┘
```

---

## Authentication

### Flow

1. **Login**
```typescript
// User submits credentials
POST /auth/login
{
  "email": "user@example.com",
  "password": "password123"
}

// Backend responds with token
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "user": {
      "id": "user-123",
      "email": "user@example.com",
      "name": "John Doe",
      "role": "owner",
      "schoolId": "school-456"
    }
  }
}
```

2. **Token Storage**
```typescript
// Stored in Zustand with persistence
useAuthStore.getState().setAuth(token, user);
// Persisted to localStorage automatically
```

3. **Authenticated Requests**
```typescript
// Token automatically attached to all requests
GET /schools/school-456
Headers: {
  "Authorization": "Bearer eyJhbGciOiJIUzI1NiIs..."
}
```

4. **Token Expiration**
```typescript
// 401 response triggers auto-logout
if (response.status === 401) {
  useAuthStore.getState().clearAuth();
  router.push('/auth/login');
}
```

---

## API Client

### Base Configuration

```typescript
// src/lib/api/fetcher.ts
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export async function apiFetch<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> {
  const token = useAuthStore.getState().token;
  
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` }),
    ...options.headers,
  };
  
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });
  
  // Handle errors
  if (!response.ok) {
    throw new ApiError(response.status, await response.text());
  }
  
  return response.json();
}
```

### Usage

```typescript
// GET request
const schools = await api.get<School[]>('/schools');

// POST request
const newClass = await api.post<Class>('/schools/123/classes', {
  name: 'Math 101',
  grade: '10',
});

// PUT request
const updated = await api.put<Student>('/students/456', {
  name: 'Updated Name',
});

// DELETE request
await api.delete('/classes/789');
```

---

## React Query Hooks

### Why React Query?

- Automatic caching
- Background refetching
- Optimistic updates
- Loading/error states
- Deduplication

### Example: Classes Hook

```typescript
// src/lib/hooks/useClasses.ts
export function useClasses(schoolId: string) {
  return useQuery({
    queryKey: ['classes', schoolId],
    queryFn: () => classApi.listClasses(schoolId),
    enabled: !!schoolId,
    staleTime: 60 * 1000, // 1 minute
  });
}

// Usage in component
function ClassesPage() {
  const { data: classes, isLoading, error } = useClasses(schoolId);
  
  if (isLoading) return <Spinner />;
  if (error) return <Error message={error.message} />;
  
  return <ClassList classes={classes} />;
}
```

### Mutations

```typescript
export function useCreateClass(schoolId: string) {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: CreateClassData) => 
      classApi.createClass(schoolId, data),
    
    // Optimistic update
    onMutate: async (newClass) => {
      await queryClient.cancelQueries(['classes', schoolId]);
      
      const previous = queryClient.getQueryData(['classes', schoolId]);
      
      queryClient.setQueryData(['classes', schoolId], (old: Class[]) => [
        ...old,
        { ...newClass, id: 'temp-id' },
      ]);
      
      return { previous };
    },
    
    // Rollback on error
    onError: (err, newClass, context) => {
      queryClient.setQueryData(
        ['classes', schoolId],
        context.previous
      );
    },
    
    // Refetch on success
    onSuccess: () => {
      queryClient.invalidateQueries(['classes', schoolId]);
    },
  });
}
```

---

## Error Handling

### API Error Types

```typescript
class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public data?: any
  ) {
    super(message);
  }
}
```

### Error Responses

```typescript
// 400 Bad Request
{
  "success": false,
  "error": "Invalid input",
  "message": "Email is required"
}

// 401 Unauthorized
{
  "success": false,
  "error": "Unauthorized",
  "message": "Invalid or expired token"
}

// 403 Forbidden
{
  "success": false,
  "error": "Forbidden",
  "message": "You don't have permission"
}

// 404 Not Found
{
  "success": false,
  "error": "Not found",
  "message": "Resource not found"
}

// 500 Server Error
{
  "success": false,
  "error": "Internal server error",
  "message": "Something went wrong"
}
```

### Handling in Components

```typescript
function MyComponent() {
  const { data, error, isError } = useQuery(...);
  
  if (isError) {
    // Show user-friendly message
    return (
      <Alert variant="error">
        {error.message || 'Something went wrong'}
      </Alert>
    );
  }
  
  // ... rest of component
}
```

### Global Error Handler

```typescript
// src/lib/api/fetcher.ts
if (!response.ok) {
  const error = await response.json();
  
  // Show toast notification
  toast.error(error.message || 'An error occurred');
  
  throw new ApiError(response.status, error.message);
}
```

---

## Offline Support

### Attendance Offline Queue

```typescript
// src/lib/store/attendance.store.ts
interface OfflineAttendance {
  tempId: string;
  studentId: string;
  classId: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  timestamp: number;
}

export const useAttendanceStore = create<AttendanceState>()(
  persist(
    (set, get) => ({
      offlineQueue: [],
      isOnline: true,
      
      addToOfflineQueue: (attendance) => {
        set((state) => ({
          offlineQueue: [
            ...state.offlineQueue,
            {
              ...attendance,
              tempId: `offline-${Date.now()}`,
              timestamp: Date.now(),
            },
          ],
        }));
      },
      
      syncOfflineQueue: async () => {
        const { offlineQueue } = get();
        
        for (const record of offlineQueue) {
          try {
            await attendanceApi.markAttendance(record);
            get().removeFromOfflineQueue(record.tempId);
          } catch (error) {
            console.error('Failed to sync:', error);
          }
        }
      },
    }),
    { name: 'attendance-storage' }
  )
);
```

### Online/Offline Detection

```typescript
// src/hooks/useOnlineStatus.ts
export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const { syncOfflineQueue } = useAttendanceStore();
  
  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      syncOfflineQueue(); // Auto-sync when back online
    };
    
    const handleOffline = () => {
      setIsOnline(false);
    };
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);
  
  return isOnline;
}
```

### Usage in Components

```typescript
function MarkAttendance() {
  const isOnline = useOnlineStatus();
  const markAttendance = useMarkAttendance();
  
  const handleSubmit = (data) => {
    if (!isOnline) {
      // Save to offline queue
      useAttendanceStore.getState().addToOfflineQueue(data);
      toast.info('Saved offline. Will sync when online.');
    } else {
      // Submit immediately
      markAttendance.mutate(data);
    }
  };
  
  return (
    <div>
      {!isOnline && (
        <Alert variant="warning">
          You're offline. Changes will sync when reconnected.
        </Alert>
      )}
      {/* ... form */}
    </div>
  );
}
```

---

## API Endpoints Reference

### Authentication

```typescript
POST   /auth/login              // Login
POST   /auth/register           // Register owner
POST   /auth/forgot-password    // Request password reset
POST   /auth/reset-password     // Reset password
POST   /auth/accept-invite      // Accept teacher invitation
GET    /auth/me                 // Get current user
POST   /auth/logout             // Logout
```

### Schools

```typescript
GET    /schools                 // List all schools (admin)
GET    /schools/:id             // Get school details
PUT    /schools/:id             // Update school
```

### Teachers

```typescript
GET    /schools/:schoolId/teachers           // List teachers
POST   /schools/:schoolId/teachers/invite    // Invite teacher
GET    /teachers/:id                         // Get teacher
PUT    /teachers/:id                         // Update teacher
DELETE /teachers/:id                         // Remove teacher
```

### Students

```typescript
GET    /schools/:schoolId/students    // List students
POST   /schools/:schoolId/students    // Create student
GET    /students/:id                  // Get student
PUT    /students/:id                  // Update student
DELETE /students/:id                  // Delete student
POST   /schools/:schoolId/students/bulk  // Bulk upload CSV
```

### Classes

```typescript
GET    /schools/:schoolId/classes    // List classes
POST   /schools/:schoolId/classes    // Create class
GET    /classes/:id                  // Get class
PUT    /classes/:id                  // Update class
DELETE /classes/:id                  // Delete class
GET    /classes/:id/students         // Get class students
```

### Attendance

```typescript
POST   /attendance              // Mark attendance
POST   /attendance/bulk         // Bulk mark attendance
GET    /attendance              // Get attendance records
PUT    /attendance/:id          // Update attendance
```

### Analytics

```typescript
GET    /analytics/:schoolId/overview           // School overview
GET    /analytics/classes/:classId             // Class analytics
GET    /analytics/students/:studentId          // Student analytics
```

### Subscriptions

```typescript
GET    /subscriptions/:schoolId                // Get subscription
POST   /subscriptions/:schoolId/upgrade        // Upgrade plan
POST   /subscriptions/:schoolId/cancel         // Cancel subscription
POST   /subscriptions/:schoolId/checkout       // Create checkout session
```

---

## Request/Response Examples

### Create Student

**Request:**
```http
POST /schools/school-123/students
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

{
  "name": "John Doe",
  "email": "john@example.com",
  "studentNumber": "S12345",
  "grade": "10",
  "classId": "class-456"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "student-789",
    "schoolId": "school-123",
    "classId": "class-456",
    "name": "John Doe",
    "email": "john@example.com",
    "studentNumber": "S12345",
    "grade": "10",
    "status": "active",
    "createdAt": "2024-01-15T10:30:00Z"
  }
}
```

### Mark Attendance

**Request:**
```http
POST /attendance
Content-Type: application/json
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...

{
  "studentId": "student-789",
  "classId": "class-456",
  "date": "2024-01-15",
  "status": "present",
  "notes": "On time"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "attendance-101",
    "studentId": "student-789",
    "classId": "class-456",
    "date": "2024-01-15",
    "status": "present",
    "markedBy": "teacher-456",
    "markedAt": "2024-01-15T09:05:00Z",
    "notes": "On time"
  }
}
```

---

## Testing API Integration

### Manual Testing

```typescript
// Test in browser console
const response = await fetch('http://localhost:3000/api/test', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer YOUR_TOKEN',
  },
  body: JSON.stringify({ test: 'data' }),
});

const data = await response.json();
console.log(data);
```

### Using React Query Devtools

```typescript
// Add to src/app/layout.tsx
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

export default function RootLayout({ children }) {
  return (
    <QueryProvider>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryProvider>
  );
}
```

---

## Best Practices

1. **Always use React Query hooks** - Don't call API directly in components
2. **Handle loading states** - Show spinners/skeletons
3. **Handle errors gracefully** - Show user-friendly messages
4. **Implement optimistic updates** - Better UX
5. **Use proper TypeScript types** - Type safety
6. **Cache appropriately** - Set correct staleTime
7. **Invalidate queries** - After mutations
8. **Test offline scenarios** - Ensure offline support works
9. **Log errors** - Use Sentry or similar
10. **Monitor API performance** - Track slow requests

---

## Troubleshooting

### CORS Errors

**Problem:** `Access-Control-Allow-Origin` error

**Solution:** Configure backend CORS headers
```typescript
// Cloudflare Worker
response.headers.set('Access-Control-Allow-Origin', 'https://your-domain.com');
response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');
```

### Token Expiration

**Problem:** Frequent 401 errors

**Solution:** Implement token refresh
```typescript
// Check token expiration before requests
if (isTokenExpired(token)) {
  const newToken = await refreshToken();
  useAuthStore.getState().setAuth(newToken, user);
}
```

### Slow Requests

**Problem:** API calls taking too long

**Solution:**
- Implement pagination
- Add loading indicators
- Use React Query caching
- Optimize backend queries

---

## Support

For API integration issues:
- Check backend logs
- Use browser DevTools Network tab
- Enable React Query Devtools
- Check this documentation
- Open GitHub issue

---

**Happy coding!** 🚀
