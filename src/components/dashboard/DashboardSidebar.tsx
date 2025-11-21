'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Calendar,
  BarChart3,
  Settings,
  CreditCard,
  Building2,
  UserCircle,
  LogOut,
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuthStore } from '@/lib/store/auth.store';
import { useLogout } from '@/lib/hooks/useAuth';
import type { UserRole } from '@/types';

interface NavItem {
  label: string;
  href: string;
  icon: any;
  roles: UserRole[];
}

const navItems: NavItem[] = [
  {
    label: 'Dashboard',
    href: '/dashboard/owner',
    icon: LayoutDashboard,
    roles: ['school_owner'],
  },
  {
    label: 'Classes',
    href: '/dashboard/owner/classes',
    icon: GraduationCap,
    roles: ['school_owner'],
  },
  {
    label: 'Students',
    href: '/dashboard/owner/students',
    icon: Users,
    roles: ['school_owner'],
  },
  {
    label: 'Teachers',
    href: '/dashboard/owner/teachers',
    icon: UserCircle,
    roles: ['school_owner'],
  },
  {
    label: 'Attendance',
    href: '/dashboard/owner/attendance',
    icon: Calendar,
    roles: ['school_owner'],
  },
  {
    label: 'Analytics',
    href: '/dashboard/owner/analytics',
    icon: BarChart3,
    roles: ['school_owner'],
  },
  {
    label: 'Subscription',
    href: '/dashboard/owner/subscription',
    icon: CreditCard,
    roles: ['school_owner'],
  },
  {
    label: 'Settings',
    href: '/dashboard/owner/settings',
    icon: Settings,
    roles: ['school_owner'],
  },
  // Teacher routes
  {
    label: 'Dashboard',
    href: '/dashboard/teacher',
    icon: LayoutDashboard,
    roles: ['teacher'],
  },
  {
    label: 'My Classes',
    href: '/dashboard/teacher/classes',
    icon: GraduationCap,
    roles: ['teacher'],
  },
  {
    label: 'Mark Attendance',
    href: '/dashboard/teacher/attendance',
    icon: Calendar,
    roles: ['teacher'],
  },
  {
    label: 'Profile',
    href: '/dashboard/teacher/profile',
    icon: UserCircle,
    roles: ['teacher'],
  },
  // Admin routes
  {
    label: 'Dashboard',
    href: '/dashboard/admin',
    icon: LayoutDashboard,
    roles: ['admin'],
  },
  {
    label: 'Schools',
    href: '/dashboard/admin/schools',
    icon: Building2,
    roles: ['admin'],
  },
  {
    label: 'Statistics',
    href: '/dashboard/admin/stats',
    icon: BarChart3,
    roles: ['admin'],
  },
];

export function DashboardSidebar({
  isOpen,
  onClose
}: {
  isOpen?: boolean;
  onClose?: () => void;
}) {
  const pathname = usePathname();
  const user = useAuthStore((state) => state.user);
  const logout = useLogout();

  const filteredNavItems = navItems.filter((item) =>
    user ? item.roles.includes(user.role) : false
  );

  return (
    <>
      {/* Mobile Overlay */}
      <div
        className={cn(
          "fixed inset-0 bg-gray-900/50 z-40 lg:hidden transition-opacity duration-300",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={onClose}
      />

      <aside
        className={cn(
          "fixed lg:sticky top-0 left-0 z-50 h-screen w-72 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 shadow-xl lg:shadow-none",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Calendar className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
              AttendEase
            </span>
          </Link>
          <button
            onClick={onClose}
            className="lg:hidden p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {filteredNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group',
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-blue-600 dark:hover:text-blue-400'
                )}
              >
                <Icon className={cn("h-5 w-5 transition-transform group-hover:scale-110", isActive ? "text-white" : "")} />
                <span className="font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50/50 dark:bg-gray-800/50">
          <div className="mb-4 p-4 bg-white dark:bg-gray-700/50 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <div>
                <p className="text-sm font-bold text-gray-900 dark:text-white truncate max-w-[120px]">
                  {user?.name}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400 truncate max-w-[120px]">{user?.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full capitalize">
                {user?.role?.replace('_', ' ')}
              </span>
            </div>
          </div>
          <button
            onClick={() => logout.mutate()}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors font-medium border border-transparent hover:border-red-100 dark:hover:border-red-900/30"
          >
            <LogOut className="h-5 w-5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
