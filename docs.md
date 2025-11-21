🏠 1. LANDING PAGE REQUIREMENTS

Build a beautiful, modern SaaS marketing site at /.

Sections:

Hero with bold headline, subheadline, CTA buttons ("Get Started", "View Pricing")

Dashboard mockups / animated device frames

Features (Attendance Tracking, Class Management, Teacher Invites, Analytics)

Pricing (Free, Pro, Enterprise)

Testimonials

FAQ

Footer with links and social icons

Visual Style:

Tailwind + TailAdmin components

Soft gradients, rounded corners, tasteful animations

A premium product look (similar to Vercel, Linear, Framer)

🔐 2. AUTHENTICATION PAGES

Styled using TailAdmin.

Pages:

Login

Register (Owner registration)

Forgot password

Reset password

Accept invitation (for teachers)

Post-login routing based on roles:

Owner → /dashboard/owner

Teacher → /dashboard/teacher

Admin → /dashboard/admin

Use Stunk for:

Auth token management

User profile state

Role logic

Persisted storage (session or local storage)

📊 3. ROLE-BASED DASHBOARDS

Use TailAdmin’s sidebar + topbar layout and generate 3 dashboards.

Owner Dashboard

Widgets:

Total students

Total teachers

Total classes

Attendance today
Charts:

Weekly attendance trend

Class performance bar chart

Pages under /dashboard/owner/:

Classes

Students

Teachers

Attendance

Analytics

Subscription/Billing

Settings

Teacher Dashboard

Pages under /dashboard/teacher/:

My Classes

Class Roster

Mark Attendance (beautiful grid/table)

Attendance logs

My profile

Sections optimized for touch/mobile for attendance marking.

Admin Dashboard

Pages under /dashboard/admin/:

List of schools

Global stats

Active subscriptions

Owner management

📚 4. MANAGEMENT PAGES
Classes

Create/Edit/Delete classes

Assign teachers

List students

Class overview dashboard

Teachers

List teachers

Invite teacher (email → backend token)

Pending invites

Remove or deactivate teacher

Students

Add student

Edit student

Student profile with attendance history

Bulk upload via CSV modal

Filter by class, grade, status

🗓 5. ATTENDANCE SYSTEM

Teacher flow:

Beautiful attendance table

Each student row → present/absent toggle

“Mark all present” button

Subtle animations for toggles

Optimistic updates using React Query

Offline-friendly fallback via Stunk if network drops

Owner flow:

Calendar-style attendance overview

Date filters

Class filters

Student filters

📈 6. ANALYTICS

Use Recharts or Chart.js for charts like:

Attendance trend line chart

Class-by-class comparison bar chart

Student heatmap (30-day attendance)

Teacher activity chart

Include loading skeletons matching TailAdmin styling.

💸 7. SUBSCRIPTION SYSTEM

Pages for:

Pricing plans

Plan comparison tables

Upgrade/downgrade flow

Billing portal (Stripe)

Subscription status page

Limitations displayed clearly based on plan:

Students count limit

Class limit

Teachers limit

Advanced analytics availability

TailAdmin card components required for pricing display.

🧩 8. BACKEND INTEGRATION USING REACT QUERY

Implement strongly typed API wrappers for:

/auth/*

/schools/*

/teachers/*

/students/*

/classes/*

/attendance/*

/analytics/*

/subscriptions/*

Backend communication rules:

Use a unified apiFetch with auth token injection

Auto-redirect to login on unauthorized responses

Transform errors into friendly toast messages

Never duplicate API calls (staleTime + cacheTime)

💠 9. STATE MANAGEMENT USING STUNK

You must use Stunk for:

Global Auth Store

Token

User Profile

Role (owner | teacher | admin)

Current School

Persisted login state

UI State Store

Sidebar open/closed

Modal visibility states

Theme (light/dark)

Optional Offline Attendance Store

Save offline attendance marks

Replay sync when connection returns

All state must be modular and well-typed.

📂 10. REQUIRED PROJECT STRUCTURE
src/
  app/
    (marketing)/      # landing pages
    auth/
    dashboard/
      owner/
      teacher/
      admin/
  components/
    forms/
    tables/
    charts/
    modals/
    ui/
  lib/
    api/
      fetcher.ts
      endpoints.ts
    stunk/
      auth.store.ts
      ui.store.ts
      attendance.store.ts
    utils/
    hooks/
  types/
  styles/

📦 11. FINAL OUTPUT EXPECTATIONS

You must generate:

✔ Full Next.js project structure
✔ Fully built landing page
✔ All dashboard pages
✔ All modals, forms, tables, and UI components
✔ Stunk state stores
✔ API wrappers + React Query hooks
✔ Charts + Skeletons
✔ TailAdmin styled layout + sidebar + topbar
✔ Role-based route protection
✔ A complete README explaining setup and commands

Everything must be production-quality and ready for deployment.


🏠 1. LANDING PAGE REQUIREMENTS

Build a beautiful, modern SaaS marketing site at /.

Sections:

Hero with bold headline, subheadline, CTA buttons ("Get Started", "View Pricing")

Dashboard mockups / animated device frames

Features (Attendance Tracking, Class Management, Teacher Invites, Analytics)

Pricing (Free, Pro, Enterprise)

Testimonials

FAQ

Footer with links and social icons

Visual Style:

Tailwind + TailAdmin components

Soft gradients, rounded corners, tasteful animations

A premium product look (similar to Vercel, Linear, Framer)

🔐 2. AUTHENTICATION PAGES

Styled using TailAdmin.

Pages:

Login

Register (Owner registration)

Forgot password

Reset password

Accept invitation (for teachers)

Post-login routing based on roles:

Owner → /dashboard/owner

Teacher → /dashboard/teacher

Admin → /dashboard/admin

Use Stunk for:

Auth token management

User profile state

Role logic

Persisted storage (session or local storage)

📊 3. ROLE-BASED DASHBOARDS

Use TailAdmin’s sidebar + topbar layout and generate 3 dashboards.

Owner Dashboard

Widgets:

Total students

Total teachers

Total classes

Attendance today
Charts:

Weekly attendance trend

Class performance bar chart

Pages under /dashboard/owner/:

Classes

Students

Teachers

Attendance

Analytics

Subscription/Billing

Settings

Teacher Dashboard

Pages under /dashboard/teacher/:

My Classes

Class Roster

Mark Attendance (beautiful grid/table)

Attendance logs

My profile

Sections optimized for touch/mobile for attendance marking.

Admin Dashboard

Pages under /dashboard/admin/:

List of schools

Global stats

Active subscriptions

Owner management

📚 4. MANAGEMENT PAGES
Classes

Create/Edit/Delete classes

Assign teachers

List students

Class overview dashboard

Teachers

List teachers

Invite teacher (email → backend token)

Pending invites

Remove or deactivate teacher

Students

Add student

Edit student

Student profile with attendance history

Bulk upload via CSV modal

Filter by class, grade, status

🗓 5. ATTENDANCE SYSTEM

Teacher flow:

Beautiful attendance table

Each student row → present/absent toggle

“Mark all present” button

Subtle animations for toggles

Optimistic updates using React Query

Offline-friendly fallback via Stunk if network drops

Owner flow:

Calendar-style attendance overview

Date filters

Class filters

Student filters

📈 6. ANALYTICS

Use Recharts or Chart.js for charts like:

Attendance trend line chart

Class-by-class comparison bar chart

Student heatmap (30-day attendance)

Teacher activity chart

Include loading skeletons matching TailAdmin styling.

💸 7. SUBSCRIPTION SYSTEM

Pages for:

Pricing plans

Plan comparison tables

Upgrade/downgrade flow

Billing portal (Stripe)

Subscription status page

Limitations displayed clearly based on plan:

Students count limit

Class limit

Teachers limit

Advanced analytics availability

TailAdmin card components required for pricing display.

🧩 8. BACKEND INTEGRATION USING REACT QUERY

Implement strongly typed API wrappers for:

/auth/*

/schools/*

/teachers/*

/students/*

/classes/*

/attendance/*

/analytics/*

/subscriptions/*

Backend communication rules:

Use a unified apiFetch with auth token injection

Auto-redirect to login on unauthorized responses

Transform errors into friendly toast messages

Never duplicate API calls (staleTime + cacheTime)

💠 9. STATE MANAGEMENT USING STUNK

You must use Stunk for:

Global Auth Store

Token

User Profile

Role (owner | teacher | admin)

Current School

Persisted login state

UI State Store

Sidebar open/closed

Modal visibility states

Theme (light/dark)

Optional Offline Attendance Store

Save offline attendance marks

Replay sync when connection returns

All state must be modular and well-typed.

📂 10. REQUIRED PROJECT STRUCTURE
src/
  app/
    (marketing)/      # landing pages
    auth/
    dashboard/
      owner/
      teacher/
      admin/
  components/
    forms/
    tables/
    charts/
    modals/
    ui/
  lib/
    api/
      fetcher.ts
      endpoints.ts
    stunk/
      auth.store.ts
      ui.store.ts
      attendance.store.ts
    utils/
    hooks/
  types/
  styles/

📦 11. FINAL OUTPUT EXPECTATIONS

You must generate:

✔ Full Next.js project structure
✔ Fully built landing page
✔ All dashboard pages
✔ All modals, forms, tables, and UI components
✔ Stunk state stores
✔ API wrappers + React Query hooks
✔ Charts + Skeletons
✔ TailAdmin styled layout + sidebar + topbar
✔ Role-based route protection
✔ A complete README explaining setup and commands

Everything must be production-quality and ready for deployment.