export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.example.com';

export const SUBSCRIPTION_LIMITS = {
  free: {
    students: 50,
    teachers: 3,
    classes: 5,
    analytics: false,
  },
  pro: {
    students: 500,
    teachers: 20,
    classes: 50,
    analytics: true,
  },
  enterprise: {
    students: Infinity,
    teachers: Infinity,
    classes: Infinity,
    analytics: true,
  },
};

export const PRICING_PLANS = [
  {
    name: 'Free',
    price: 0,
    period: 'forever',
    features: [
      'Up to 50 students',
      'Up to 3 teachers',
      'Up to 5 classes',
      'Basic attendance tracking',
      'Email support',
    ],
    limitations: [
      'No advanced analytics',
      'Limited export options',
    ],
  },
  {
    name: 'Pro',
    price: 49,
    period: 'month',
    popular: true,
    features: [
      'Up to 500 students',
      'Up to 20 teachers',
      'Up to 50 classes',
      'Advanced analytics',
      'Bulk operations',
      'CSV import/export',
      'Priority support',
      'Custom reports',
    ],
  },
  {
    name: 'Enterprise',
    price: 199,
    period: 'month',
    features: [
      'Unlimited students',
      'Unlimited teachers',
      'Unlimited classes',
      'Advanced analytics',
      'API access',
      'Custom integrations',
      'Dedicated support',
      'SLA guarantee',
      'Custom branding',
    ],
  },
];

export const ROUTES = {
  HOME: '/',
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: '/auth/reset-password',
   ACCEPT_INVITE: '/auth/accept-invite',
   SETUP_SCHOOL: '/setup-school',
   GUEST_ONBOARDING: '/guest-onboarding',

  OWNER_DASHBOARD: '/dashboard/owner',
  OWNER_CLASSES: '/dashboard/owner/classes',
  OWNER_STUDENTS: '/dashboard/owner/students',
  OWNER_TEACHERS: '/dashboard/owner/teachers',
  OWNER_ATTENDANCE: '/dashboard/owner/attendance',
  OWNER_ANALYTICS: '/dashboard/owner/analytics',
  OWNER_SUBSCRIPTION: '/dashboard/owner/subscription',
  OWNER_SETTINGS: '/dashboard/owner/settings',

  TEACHER_DASHBOARD: '/dashboard/teacher',
  TEACHER_CLASSES: '/dashboard/teacher/classes',
  TEACHER_ATTENDANCE: '/dashboard/teacher/attendance',
  TEACHER_PROFILE: '/dashboard/teacher/profile',

  ADMIN_DASHBOARD: '/dashboard/admin',
  ADMIN_SCHOOLS: '/dashboard/admin/schools',
  ADMIN_STATS: '/dashboard/admin/stats',
};
