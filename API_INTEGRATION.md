# API Integration Guide

This document explains how the Next.js frontend talks to the Attendance Management API described in `api.json`. It reshapes the OpenAPI spec into practical guidance without changing the project structure.

## Table of Contents
- [Overview & Architecture](#overview--architecture)
- [Authentication & Authorization](#authentication--authorization)
- [API Client](#api-client)
- [React Query Hooks](#react-query-hooks)
- [Domain Endpoints](#domain-endpoints)
  - [Users & Auth](#users--auth)
  - [Schools](#schools)
  - [Teachers](#teachers)
  - [Classes](#classes)
  - [Students](#students)
  - [Attendance](#attendance)
  - [Analytics](#analytics)
- [Error Handling](#error-handling)
- [Offline Support](#offline-support)
- [Testing API Integration](#testing-api-integration)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)
- [Support](#support)

---

## Overview & Architecture

```
┌──────────────────────┐
│      Next.js 16      │
│   (App Router UI)    │
└──────────┬───────────┘
           │ HTTPS/JSON
┌──────────▼───────────┐
│  API Fetcher Layer   │  ← `src/lib/api`
└──────────┬───────────┘
           │ Bearer token
┌──────────▼───────────┐
│ Attendance API       │  ← `/api/*` routes from `api.json`
└──────────┬───────────┘
           │ Persistent storage (Cloudflare D1 / KV / Workers)
┌──────────▼───────────┐
│ Data layer           │
└──────────────────────┘
```

- **Base URL**: `process.env.NEXT_PUBLIC_API_URL` (e.g. `https://api.attendease.com`)
- **Security**: HTTP bearer tokens (`Authorization: Bearer <JWT>`) defined in `components.securitySchemes.Bearer`.
- **Transport**: JSON over HTTPS; no custom headers beyond auth/content-type.

---

## Authentication & Authorization

All core auth endpoints live under `/api/users/*` unless stated otherwise. They enforce JSON bodies described in the OpenAPI spec.

| Flow | Method & Path | Body summary | Success payload |
| --- | --- | --- | --- |
| Sign up user | `POST /api/users/sign-up` | `email`, `password`, optional `firstName`, `lastName` | `{ id }` |
| Register owner + school | `POST /api/users/register-school-owner` | Adds `schoolName` | `{ id }` |
| Sign in | `POST /api/users/sign-in` | `email`, `password` | `{ token }` |
| SPA Google login | `POST /api/users/google/login` | `code`, optional `state` | `{ token, user }` |
| Fetch profile | `GET /api/users/profile` | Bearer auth | `{ user: { ... } }` |
| Accept teacher invite | `POST /api/teachers/accept-invite` | `token`, `password` | `{ token }` |

### Token lifecycle

```typescript
// src/lib/api/fetcher.ts
if (response.status === 401) {
  useAuthStore.getState().clearAuth();
  router.push('/auth/login');
}
```

- Persist auth state with `zustand/persist`.
- Encourage proactive expiration checks before mutating (especially on slow networks).
- Google login endpoint is optimized for SPAs—no backend callback required.

### Sample: Accepting an invite

```http
POST /api/teachers/accept-invite
Content-Type: application/json

{
  "token": "invite-token",
  "password": "TeacherP@ss1"
}
```

Responses:
- `200`: `{ "token": "<jwt>" }`
- `404`: invite already used or expired (surface message to user).

---

## API Client

```typescript
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export async function apiFetch<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> {
  const token = useAuthStore.getState().token;
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const message = await response.text();
    throw new ApiError(response.status, message);
  }

  return response.json();
}
```

- Wrap `apiFetch` with lightweight helpers (`api.get`, `api.post`, …) to centralize verb usage.
- Store endpoint constants (e.g., `/api/attendance/mark`) in `src/lib/api/routes.ts`.
- Generate request/response types from `api.json` via `openapi-typescript` for compile-time safety.

---

## React Query Hooks

Continue using React Query for all server state:

```typescript
export function useClasses() {
  return useQuery({
    queryKey: ['classes'],
    queryFn: classApi.list,
    staleTime: 60_000,
  });
}

export function useCreateClass() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: classApi.create,
    onMutate: optimisticClassCreate(queryClient),
    onError: (_err, _vars, ctx) => ctx?.rollback?.(),
    onSuccess: () => queryClient.invalidateQueries(['classes']),
  });
}
```

- Always include the domain identifier in the `queryKey` (`['students', classId]`).
- Keep optimistic update helpers near their domain modules for easier maintenance.
- Use `enabled` guards to avoid hitting the API with missing parameters.

---

## Domain Endpoints

### Users & Auth

```text
POST /api/users/sign-up
POST /api/users/register-school-owner
POST /api/users/sign-in
POST /api/users/google/login
GET  /api/users/profile
```

- Request bodies validate email format and enforce password length (≥ 8).
- Profile responses return `user.id`, `email`, `first_name`, `last_name`, `created_at`.
- Google login returns `role` (`super_admin | school_owner | teacher`) plus `schoolId` if applicable.

### Schools

| Method | Path | Description | Body | Success |
| --- | --- | --- | --- | --- |
| `POST` | `/api/schools` | Create school (owners only) | `{ name, address? }` | `201 { id }` |
| `GET` | `/api/schools/{id}` | Fetch school meta | – | `200 { school }` |
| `PATCH` | `/api/schools/{id}` | Update `name`/`address` | Partial object | `200 { school }` |

Error responses: `400` (validation), `401` (missing auth), `404` (unknown school).

### Teachers

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/api/teachers/invite` | Owners invite teachers (`email`, `firstName`, `lastName`). |
| `POST` | `/api/teachers/accept-invite` | Token + password to activate account. |
| `GET` | `/api/teachers` | List teachers for the authenticated school. |

List responses include `id`, `firstName`, `lastName`, `email`, `schoolId`, `createdAt`.

### Classes

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/api/classes` | Create class with `name` and optional `teacherId`. |
| `GET` | `/api/classes` | List classes for the current school. |
| `GET` | `/api/classes/{id}` | Retrieve single class details. |
| `PATCH` | `/api/classes/{id}` | Update `name`/`teacherId`. |
| `DELETE` | `/api/classes/{id}` | Remove a class. |

Create responses return `{ id }`; detail responses include `teacherId`, `schoolId`, `createdAt`, `updatedAt`.

### Students

| Method | Path | Description |
| --- | --- | --- |
| `POST` | `/api/students` | Create student (`firstName`, `lastName`, `classId`, optional `parentEmail`/`parentPhone`). |
| `GET` | `/api/students` | List students for a school/class (query parameters supported). |
| `GET` | `/api/students/{id}` | Fetch student details. |
| `PATCH` | `/api/students/{id}` | Update profile/contact info. |
| `DELETE` | `/api/students/{id}` | Remove student record. |

Collections return `{ students: Student[] }` with audit metadata.

### Attendance

| Method | Path | Description | Required fields |
| --- | --- | --- | --- |
| `POST` | `/api/attendance/mark` | Record attendance | `studentId`, `classId`, `status (present|absent|late)`; optional `date`, `note`. |
| `GET` | `/api/attendance/class/{classId}` | Query attendance for class (optional `startDate`, `endDate`) | Path `classId`. |
| `GET` | `/api/attendance/student/{studentId}` | Query attendance for student (optional date range) | Path `studentId`. |

Responses follow `{ attendance: AttendanceRecord[] }` with `schoolId`, `teacherId`, timestamps, and notes.

### Analytics

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/analytics/school` | School-wide stats (optional `startDate`, `endDate`). |
| `GET` | `/api/analytics/class/{classId}` | Class-level breakdowns. |
| `GET` | `/api/analytics/student/{studentId}` | Student trend data. |

Each endpoint returns `{ stats: ... }`. Handle `null` gracefully when insufficient data exists.

---

## Error Handling

The API returns consistent error envelopes:

```json
{
  "message": "Human readable summary"
}
```

```typescript
export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public data?: unknown
  ) {
    super(message);
  }
}
```

- **400** – Validation (surface `message` next to the form).
- **401** – Missing/expired token (force logout).
- **403** – Role mismatch (display permission warning).
- **404** – Resource missing (invite token, school, etc.).
- **500** – Unexpected server error (toast + logging).

All React Query hooks should branch on `isError` and render accessible alerts.

---

## Offline Support

Attendance writes must remain resilient offline.

```typescript
interface OfflineAttendance {
  tempId: string;
  studentId: string;
  classId: string;
  date: string;
  status: 'present' | 'absent' | 'late';
  timestamp: number;
  note?: string;
}
```

1. Queue submissions when `useOnlineStatus()` reports `false`.
2. Persist via `zustand/persist` (key: `attendance-storage`).
3. On reconnect, iterate queue → `attendanceApi.mark(record)` → `removeFromOfflineQueue(tempId)`.
4. Notify users with toasts so they know when syncing succeeds or fails.

---

## Testing API Integration

### Manual smoke testing

```bash
curl -X POST "$NEXT_PUBLIC_API_URL/api/users/sign-in" \
  -H "Content-Type: application/json" \
  -d '{"email":"owner@example.com","password":"secret123"}'
```

- Mirror every endpoint in Postman/Bruno collections generated from `api.json`.
- Leverage React Query Devtools in `src/app/layout.tsx` to inspect cache state.

### Component tests

- Mock `apiFetch` or use MSW with fixtures derived from the spec.
- Assert that hooks call correct endpoints, pass bodies, and handle `ApiError`.

---

## Best Practices

1. **Mirror `api.json`** – Define route constants and regenerate TS types whenever the spec changes.
2. **Centralize domain APIs** – `studentApi`, `classApi`, etc., should be the single touch points for components.
3. **Use React Query for everything** – Avoid raw `fetch` calls in components.
4. **Guard by role** – Hide owner-only actions in the UI to avoid avoidable `403`s.
5. **Batch invalidations** – Invalidate the most specific query key after mutations (`['students', classId]`).
6. **Log ApiError** – Forward status/message to monitoring (Sentry, Logtail).
7. **Throttle analytics** – Debounce filter inputs before firing analytics requests.
8. **Treat invites as secrets** – Never log invite tokens or JWTs.
9. **Document drift** – PRs that change backend contracts must update `api.json` and regenerate types/docs.
10. **Use feature flags** – Gate unaudited endpoints behind feature toggles when rolling out gradually.

---

## Troubleshooting

| Symptom | Likely cause | Fix |
| --- | --- | --- |
| `401 Unauthorized` | Missing/expired token | Clear auth store, prompt user to re-authenticate. |
| `403 Forbidden` | Wrong role hitting restricted endpoint | Adjust UI gating or escalate user privileges. |
| `400 Bad Request` | Validation failure | Surface `message`, double-check required fields (`classId`, etc.). |
| Invite rejected | Token expired/used | Reissue via `/api/teachers/invite`. |
| Analytics stale | Cached query too “fresh” | Reduce `staleTime` or trigger manual refetch. |
| CORS errors | Backend origin mismatch | Update backend `Access-Control-Allow-*` headers. |

---

## Support

- Check backend logs for request IDs associated with failures.
- Use browser DevTools → Network to confirm payloads align with this guide.
- Keep `api.json`, generated types, and this markdown in sync in the same PR.
- Open a GitHub issue with request/response samples if additional help is needed.

Happy building! 🚀
