'use client';

import { Users, GraduationCap, Calendar, CheckCircle } from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { useAuthStore } from '@/lib/store/auth.store';
import { useAnalyticsOverview } from '@/lib/hooks/useAnalytics';
import { Line, LineChart, Bar, BarChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function OwnerDashboard() {
  const user = useAuthStore((state) => state.user);
  const { data: analytics, isLoading } = useAnalyticsOverview(user?.schoolId || '');

  if (isLoading) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-gray-200 dark:bg-gray-700 rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Here's what's happening with your school today
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Students"
          value={analytics?.totalStudents || 0}
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Total Teachers"
          value={analytics?.totalTeachers || 0}
          icon={GraduationCap}
          color="purple"
        />
        <StatCard
          title="Total Classes"
          value={analytics?.totalClasses || 0}
          icon={Calendar}
          color="orange"
        />
        <StatCard
          title="Attendance Today"
          value={`${analytics?.attendanceToday?.percentage || 0}%`}
          icon={CheckCircle}
          color="green"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Trend */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Weekly Attendance Trend
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={analytics?.weeklyTrend || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="present" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="absent" stroke="#ef4444" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Class Performance */}
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Class Performance
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={analytics?.classPerfomance || []}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="className" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="attendanceRate" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-blue-600 transition text-left">
            <Users className="h-6 w-6 text-blue-600 mb-2" />
            <p className="font-semibold text-gray-900 dark:text-white">Add Student</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Register a new student
            </p>
          </button>
          <button className="p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-blue-600 transition text-left">
            <GraduationCap className="h-6 w-6 text-purple-600 mb-2" />
            <p className="font-semibold text-gray-900 dark:text-white">Invite Teacher</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Send an invitation
            </p>
          </button>
          <button className="p-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:border-blue-600 transition text-left">
            <Calendar className="h-6 w-6 text-orange-600 mb-2" />
            <p className="font-semibold text-gray-900 dark:text-white">Create Class</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Set up a new class
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}
