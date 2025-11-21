'use client';

import React, { useState } from 'react';
import { BarChart3, TrendingUp, Users, Calendar, Filter } from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { useAuthStore } from '@/lib/store/auth.store';
import { useAnalytics } from '@/lib/hooks/useAnalytics';
import { Line, LineChart, Bar, BarChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell, PieChart, Pie, Sector } from 'recharts';

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = useState('30d');
  const user = useAuthStore((state) => state.user);
  const { data: analytics, isLoading } = useAnalytics(user?.schoolId || '', dateRange);

  // Sample data for skeleton loading
  const weeklyData = [
    { date: 'Mon', present: 450, absent: 50 },
    { date: 'Tue', present: 470, absent: 30 },
    { date: 'Wed', present: 460, absent: 40 },
    { date: 'Thu', present: 480, absent: 20 },
    { date: 'Fri', present: 465, absent: 35 },
  ];

  const classData = [
    { className: 'Math 101', rate: 95 },
    { className: 'Science 202', rate: 92 },
    { className: 'English 303', rate: 88 },
    { className: 'History 404', rate: 90 },
  ];

  const attendanceByStatus = [
    { name: 'Present', value: 85, color: '#10B981' },
    { name: 'Absent', value: 10, color: '#EF4444' },
    { name: 'Late', value: 3, color: '#F59E0B' },
    { name: 'Excused', value: 2, color: '#3B82F6' },
  ];

  // Actual data from API when available
  const actualWeeklyData = analytics?.weeklyTrend || weeklyData;
  const actualClassData = analytics?.classPerfomance || classData;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Analytics</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Detailed insights and reports
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="pl-10 pr-8 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-800 dark:text-white"
            >
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
              <option value="90d">Last 90 days</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Average Attendance"
          value={analytics?.attendanceToday?.percentage ? `${analytics.attendanceToday.percentage}%` : "94%"}
          icon={TrendingUp}
          trend={{ value: 2.5, isPositive: true }}
          color="green"
        />
        <StatCard
          title="Total Present"
          value={analytics?.attendanceToday?.present?.toString() || "2,325"}
          icon={Users}
          color="blue"
        />
        <StatCard
          title="Total Absent"
          value={analytics?.attendanceToday?.absent?.toString() || "175"}
          icon={Users}
          color="orange"
        />
        <StatCard
          title="Students"
          value={analytics?.totalStudents?.toString() || "1,234"}
          icon={Users}
          color="purple"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Weekly Attendance Trend
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={actualWeeklyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="present" stroke="#3b82f6" strokeWidth={2} name="Present" />
              <Line type="monotone" dataKey="absent" stroke="#ef4444" strokeWidth={2} name="Absent" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Attendance by Status
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={attendanceByStatus}
                cx="50%"
                cy="50%"
                labelLine={true}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
              >
                {attendanceByStatus.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Class Attendance Rates
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={actualClassData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="className" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="attendanceRate" fill="#3b82f6" name="Attendance Rate %" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
            Student Attendance Heatmap
          </h3>
          <div className="grid grid-cols-8 gap-1 mb-4">
            {/* Week headers */}
            <div></div>
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
              <div key={day} className="text-xs text-center text-gray-500 dark:text-gray-400 py-1">
                {day}
              </div>
            ))}

            {/* Sample heatmap rows */}
            {Array(5).fill(0).map((_, weekIdx) => (
              <React.Fragment key={weekIdx}>
                <div className="text-xs text-gray-500 dark:text-gray-400 py-2 text-right pr-2">
                  W{weekIdx + 1}
                </div>
                {Array(7).fill(0).map((_, dayIdx) => {
                  const value = Math.floor(Math.random() * 100);
                  let colorClass = '';

                  if (value > 90) colorClass = 'bg-green-200 dark:bg-green-900';
                  else if (value > 70) colorClass = 'bg-green-100 dark:bg-green-800';
                  else if (value > 50) colorClass = 'bg-yellow-200 dark:bg-yellow-900';
                  else if (value > 30) colorClass = 'bg-yellow-100 dark:bg-yellow-800';
                  else if (value > 10) colorClass = 'bg-red-200 dark:bg-red-900';
                  else colorClass = 'bg-red-100 dark:bg-red-800';

                  return (
                    <div
                      key={dayIdx}
                      className={`w-6 h-6 rounded-sm ${colorClass}`}
                      title={`${value}% attendance`}
                    />
                  );
                })}
              </React.Fragment>
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
            <span>0%</span>
            <span>25%</span>
            <span>50%</span>
            <span>75%</span>
            <span>100%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
