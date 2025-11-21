'use client';

import { useState } from 'react';
import { Menu } from 'lucide-react';
import { QueryProvider } from '@/lib/providers/QueryProvider';
import { DashboardSidebar } from '@/components/dashboard/DashboardSidebar';
import { ProtectedRoute } from '@/components/auth/ProtectedRoute';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <QueryProvider>
      <ProtectedRoute>
        <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900">
          <DashboardSidebar
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />

          <div className="flex-1 flex flex-col min-w-0">
            {/* Mobile Header */}
            <header className="lg:hidden bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4 flex items-center justify-between sticky top-0 z-30">
              <span className="font-bold text-gray-900 dark:text-white">AttendEase</span>
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
              >
                <Menu className="h-6 w-6" />
              </button>
            </header>

            <main className="flex-1 p-4 lg:p-8 overflow-auto">
              {children}
            </main>
          </div>
        </div>
      </ProtectedRoute>
    </QueryProvider>
  );
}
