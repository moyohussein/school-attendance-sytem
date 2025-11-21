'use client';

import { Calendar, Users, CheckCircle } from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';

export default function TeacherDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Teacher Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage your classes and mark attendance
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="My Classes"
          value={5}
          icon={Calendar}
          color="blue"
        />
        <StatCard
          title="Total Students"
          value={142}
          icon={Users}
          color="purple"
        />
        <StatCard
          title="Today's Attendance"
          value="95%"
          icon={CheckCircle}
          color="green"
        />
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
          My Classes
        </h3>
        <div className="space-y-3">
          {['Math 101', 'Science 202', 'English 303'].map((className, i) => (
            <div
              key={i}
              className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
            >
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">{className}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">30 students</p>
              </div>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                Mark Attendance
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
