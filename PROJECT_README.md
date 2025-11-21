# School Attendance Management System

A modern, production-ready School Attendance Management System built with Next.js 16, TypeScript, TailAdmin, and integrated with Cloudflare Workers backend.

![AttendEase](./banner.png)

## 🚀 Features

### 🏠 Landing Page
- Beautiful SaaS marketing site with modern design
- Hero section with compelling CTAs
- Feature showcase with icons and descriptions
- Pricing comparison table (Free, Pro, Enterprise)
- FAQ section
- Responsive footer with navigation

### 🔐 Authentication
- Login with email/password
- Owner registration with school setup
- Forgot password flow
- Reset password functionality
- Teacher invitation acceptance
- Role-based routing (Owner, Teacher, Admin)
- Persistent authentication with Zustand

### 📊 Owner Dashboard
- **Overview Dashboard**: Real-time stats, charts, and quick actions
- **Classes Management**: Create, edit, delete classes with teacher assignment
- **Students Management**: Add, edit, delete students with bulk CSV upload
- **Teachers Management**: Invite teachers via email, manage permissions
- **Attendance Tracking**: Calendar view with filters
- **Analytics**: Advanced charts and reports (Recharts)
- **Subscription Management**: Plan comparison and upgrade flow
- **Settings**: School configuration

### 👨‍🏫 Teacher Dashboard
- **My Classes**: View assigned classes
- **Mark Attendance**: Beautiful grid interface with touch-friendly toggles
- **Attendance Logs**: Historical records
- **Profile Management**: Update personal information
- **Offline Support**: Mark attendance offline, auto-sync when online

### 🔧 Admin Dashboard
- **Schools Overview**: List all schools
- **Global Statistics**: System-wide metrics
- **Subscription Management**: Monitor active subscriptions
- **Owner Management**: Manage school owners

## 🛠 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **UI Library**: React 19
- **Styling**: Tailwind CSS + TailAdmin Components
- **State Management**: Zustand (Stunk)
- **Data Fetching**: TanStack Query (React Query)
- **Charts**: Recharts
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Date Handling**: date-fns
- **Backend**: Cloudflare Workers + D1 (separate repository)

## 📁 Project Structure

```
src/
├── app/
│   ├── (marketing)/          # Landing page
│   │   └── page.tsx
│   ├── auth/                 # Authentication pages
│   │   ├── login/
│   │   ├── register/
│   │   ├── forgot-password/
│   │   └── reset-password/
│   ├── dashboard/            # Protected dashboards
│   │   ├── owner/           # Owner dashboard & pages
│   │   ├── teacher/         # Teacher dashboard & pages
│   │   └── admin/           # Admin dashboard & pages
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── auth/                # Auth components
│   ├── dashboard/           # Dashboard components
│   ├── forms/               # Form components
│   ├── modals/              # Modal dialogs
│   ├── tables/              # Table components
│   ├── charts/              # Chart components
│   └── ui/                  # Reusable UI components
├── lib/
│   ├── api/
│   │   ├── fetcher.ts       # API client with auth
│   │   └── endpoints.ts     # API endpoint definitions
│   ├── store/
│   │   ├── auth.store.ts    # Auth state (Zustand)
│   │   ├── ui.store.ts      # UI state
│   │   └── attendance.store.ts  # Offline attendance
│   ├── hooks/               # React Query hooks
│   │   ├── useAuth.ts
│   │   ├── useClasses.ts
│   │   ├── useStudents.ts
│   │   ├── useTeachers.ts
│   │   ├── useAttendance.ts
│   │   └── useAnalytics.ts
│   ├── providers/
│   │   └── QueryProvider.tsx
│   ├── utils.ts             # Utility functions
│   └── constants.ts         # App constants
└── types/
    └── index.ts             # TypeScript types
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or later (recommended 20.x+)
- pnpm (recommended) or npm/yarn
- Backend API running (Cloudflare Workers)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd school-attendance-system
```

2. **Install dependencies**
```bash
pnpm install
# or
npm install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=https://your-api-url.workers.dev
```

4. **Run the development server**
```bash
pnpm dev
# or
npm run dev
```

5. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000)

## 🔑 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_API_URL` | Backend API base URL | Yes |

## 📦 Build for Production

```bash
pnpm build
pnpm start
```

## 🎨 Customization

### Styling
- Tailwind configuration: `tailwind.config.js`
- Global styles: `src/app/globals.css`
- TailAdmin components are in `src/components/`

### API Integration
- Update API endpoints in `src/lib/api/endpoints.ts`
- Modify API client in `src/lib/api/fetcher.ts`
- Backend URL in `.env.local`

### Subscription Plans
- Edit plans in `src/lib/constants.ts` (PRICING_PLANS)
- Update limits in SUBSCRIPTION_LIMITS

## 🔐 Authentication Flow

1. User logs in → Token stored in Zustand (persisted)
2. Token automatically attached to all API requests
3. 401 responses → Auto-redirect to login
4. Role-based routing after login:
   - Owner → `/dashboard/owner`
   - Teacher → `/dashboard/teacher`
   - Admin → `/dashboard/admin`

## 📊 State Management

### Zustand Stores

**Auth Store** (`auth.store.ts`)
- Token management
- User profile
- Authentication state

**UI Store** (`ui.store.ts`)
- Sidebar state
- Theme (light/dark)
- Modal visibility

**Attendance Store** (`attendance.store.ts`)
- Offline attendance queue
- Online/offline status
- Auto-sync on reconnection

## 🎯 Key Features Implementation

### Offline Attendance
Teachers can mark attendance offline. Records are stored locally and automatically synced when connection is restored.

### Optimistic Updates
React Query provides instant UI feedback while API calls are in progress.

### Role-Based Access
Protected routes check user role and redirect unauthorized users.

### Responsive Design
Mobile-first design with TailAdmin components, optimized for tablets and phones.

## 🧪 Testing

```bash
# Run tests (when implemented)
pnpm test

# Run linting
pnpm lint
```

## 📝 API Endpoints

The frontend expects the following backend endpoints:

### Auth
- `POST /auth/login`
- `POST /auth/register`
- `POST /auth/forgot-password`
- `POST /auth/reset-password`
- `POST /auth/accept-invite`
- `GET /auth/me`

### Schools
- `GET /schools/:id`
- `PUT /schools/:id`
- `GET /schools`

### Teachers
- `GET /schools/:schoolId/teachers`
- `POST /schools/:schoolId/teachers/invite`
- `DELETE /teachers/:id`

### Students
- `GET /schools/:schoolId/students`
- `POST /schools/:schoolId/students`
- `PUT /students/:id`
- `DELETE /students/:id`

### Classes
- `GET /schools/:schoolId/classes`
- `POST /schools/:schoolId/classes`
- `PUT /classes/:id`
- `DELETE /classes/:id`

### Attendance
- `POST /attendance`
- `POST /attendance/bulk`
- `GET /attendance`

### Analytics
- `GET /analytics/:schoolId/overview`
- `GET /analytics/classes/:classId`
- `GET /analytics/students/:studentId`

### Subscriptions
- `GET /subscriptions/:schoolId`
- `POST /subscriptions/:schoolId/upgrade`
- `POST /subscriptions/:schoolId/checkout`

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [TailAdmin](https://tailadmin.com) - Admin dashboard template
- [Next.js](https://nextjs.org) - React framework
- [Tailwind CSS](https://tailwindcss.com) - Utility-first CSS
- [TanStack Query](https://tanstack.com/query) - Data fetching
- [Zustand](https://zustand-demo.pmnd.rs/) - State management
- [Recharts](https://recharts.org) - Charting library

## 📞 Support

For support, email support@attendease.com or open an issue on GitHub.

## 🗺 Roadmap

- [ ] Mobile app (React Native)
- [ ] Email notifications
- [ ] SMS alerts
- [ ] Parent portal
- [ ] Biometric attendance
- [ ] QR code check-in
- [ ] Advanced reporting
- [ ] Multi-language support

---

Built with ❤️ using Next.js and TailAdmin
