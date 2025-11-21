# AttendEase - School Attendance Management System

**AttendEase** is a modern, comprehensive attendance management system for schools built with Next.js, Tailwind CSS, and Zustand. It features role-based dashboards, real-time analytics, subscription management, and responsive design.

## 🌟 Features

- **Role-based Access**: Owner, Teacher, and Admin dashboards with appropriate permissions
- **Attendance Management**: Real-time attendance tracking with multiple status options (Present, Absent, Late, Excused)
- **Analytics Dashboard**: Detailed insights with charts and visualizations
- **Subscription System**: Plan management with free, pro, and enterprise tiers
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Offline Support**: Mark attendance even without internet connection
- **Real-time Updates**: Optimistic UI updates for smooth user experience

## 🛠 Tech Stack

- **Framework**: Next.js 16
- **Styling**: Tailwind CSS, TailAdmin components
- **State Management**: Zustand
- **Data Fetching**: React Query
- **Charts**: Recharts
- **Icons**: Lucide React
- **Animations**: Framer Motion

## 📋 Project Structure

```
src/
├── app/                    # Next.js 16 app router pages
│   ├── (marketing)/       # Landing pages
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Role-based dashboards
│   │   ├── owner/         # Owner dashboard pages
│   │   ├── teacher/       # Teacher dashboard pages
│   │   └── admin/         # Admin dashboard pages
├── components/            # Reusable UI components
├── lib/                   # Hooks, API wrappers, stores
│   ├── api/               # API endpoints and fetcher
│   ├── hooks/             # Custom React hooks
│   ├── store/             # Zustand stores
├── types/                 # TypeScript type definitions
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (or npm/yarn)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd school-attendance-system
   ```

2. Install dependencies:
   ```bash
   pnpm install
   # or
   npm install
   ```

3. Set up environment variables:
   ```bash
   cp .env.example .env.local
   # Update with your API URLs and other configurations
   ```

4. Run the development server:
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🏗️ Architecture

### Authentication
- JWT-based authentication
- Role-based routing
- Persistent login state with Zustand
- Protected routes for dashboard access

### State Management
- **Auth Store**: Manages user session, tokens, and profile
- **UI Store**: Handles theme, sidebar state, and modal visibility
- **Attendance Store**: Manages offline attendance queue

### API Integration
- Unified API fetcher with error handling
- React Query for server state management
- Automatic token injection
- Stale-while-revalidate caching strategy

### Components
- TailAdmin-styled UI components
- Responsive layouts
- Reusable chart components
- Form components with validation
- Modal and dialog components

## 🎨 UI Components

The application uses a consistent design system with:

- Tailwind CSS for styling
- TailAdmin components for dashboard layouts
- Responsive design for all screen sizes
- Dark/light theme support
- Accessible components following WCAG guidelines

## 📊 Analytics

- Attendance trends over time
- Class performance metrics
- Student attendance heatmaps
- Weekly and monthly reports
- Visualizations using Recharts

## 💳 Subscription System

- Tiered pricing plans (Free, Pro, Enterprise)
- Stripe integration for payments
- Plan limits and feature restrictions
- Subscription status management
- Upgrading/downgrading capabilities

## 📱 Mobile Responsiveness

- Touch-friendly attendance marking interface
- Responsive layouts for all screen sizes
- Optimized for both iOS and Android devices
- Offline-first approach for attendance marking

## 🔐 Security

- JWT token management
- Secure session handling
- Role-based access control
- Input validation and sanitization

## 🧪 Testing

The application follows modern testing practices:

- Component testing with Jest and React Testing Library
- API integration tests
- End-to-end testing with Playwright (recommended setup)

## 🚢 Deployment

### Vercel (Recommended)
```bash
# Deploy to Vercel directly from GitHub
vercel --prod
```

### Other Platforms
- Netlify
- AWS Amplify
- Any platform supporting Next.js static exports

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the existing issues
2. Create a new issue with detailed information
3. Include steps to reproduce if applicable

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components with [Tailwind CSS](https://tailwindcss.com/)
- State management with [Zustand](https://zustand-demo.pmnd.rs/)
- Charts with [Recharts](https://recharts.org/)
- Icons from [Lucide](https://lucide.dev/)

---

Made with ❤️ for educators and school administrators