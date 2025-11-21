'use client';

import { useState, useEffect } from 'react';
import { CheckCircle, XCircle, Clock, HelpCircle, Loader2, AlertCircle } from 'lucide-react';
import { useAuthStore } from '@/lib/store/auth.store';
import { useClassStudents, useClasses } from '@/lib/hooks/useClasses';
import { useBulkMarkAttendance } from '@/lib/hooks/useAttendance';
import { format } from 'date-fns';

export default function MarkAttendancePage() {
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [attendance, setAttendance] = useState<Record<string, 'present' | 'absent' | 'late' | 'excused'>>({});
  const [selectedClassId, setSelectedClassId] = useState<string>('');
  const user = useAuthStore((state) => state.user);
  const { data: classes } = useClasses(user?.schoolId || '');
  const bulkMarkAttendance = useBulkMarkAttendance();

  // Set first class as default when classes load
  useEffect(() => {
    if (classes && classes.length > 0 && !selectedClassId) {
      setSelectedClassId(classes[0].id);
    }
  }, [classes, selectedClassId]);

  // Get class students based on teacher's classes
  const { data: students, isLoading } = useClassStudents(selectedClassId);

  // Initialize attendance state when students load
  useEffect(() => {
    if (students && students.length > 0) {
      const initialAttendance: Record<string, 'present' | 'absent' | 'late' | 'excused'> = {};
      students.forEach(student => {
        initialAttendance[student.id] = 'present'; // Default to present
      });
      setAttendance(initialAttendance);
    }
  }, [students]);

  const handleMarkAll = (status: 'present' | 'absent' | 'late' | 'excused') => {
    const newAttendance: Record<string, 'present' | 'absent' | 'late' | 'excused'> = {};
    Object.keys(attendance).forEach(studentId => {
      newAttendance[studentId] = status;
    });
    setAttendance(newAttendance);
  };

  const handleStatusChange = (studentId: string, status: 'present' | 'absent' | 'late' | 'excused') => {
    setAttendance(prev => ({ ...prev, [studentId]: status }));
  };

  const handleSubmit = async () => {
    const records = Object.entries(attendance).map(([studentId, status]) => ({
      studentId,
      classId: selectedClassId,
      date: selectedDate,
      status,
    }));

    try {
      await bulkMarkAttendance.mutateAsync(records);
    } catch (error) {
      console.error('Failed to mark attendance:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex items-center gap-3">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span className="text-gray-600 dark:text-gray-400">Loading students...</span>
        </div>
      </div>
    );
  }

  if (!students || students.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Mark Attendance</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Record student attendance for today
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-8 text-center">
          <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            No students in this class
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            This class doesn't have any students yet. Please add students to the class first.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Mark Attendance</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Record student attendance for today
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <select
          value={selectedClassId}
          onChange={(e) => setSelectedClassId(e.target.value)}
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-800 dark:text-white"
        >
          <option value="" disabled>Select Class</option>
          {classes?.map((cls) => (
            <option key={cls.id} value={cls.id}>
              {cls.name}
            </option>
          ))}
        </select>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg dark:bg-gray-800 dark:text-white"
        />
        <button
          onClick={() => handleMarkAll('present')}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
        >
          Mark All Present
        </button>
        <button
          onClick={() => handleMarkAll('absent')}
          className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
        >
          Mark All Absent
        </button>
        <button
          onClick={() => handleMarkAll('excused')}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Mark All Excused
        </button>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Student
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Student Number
              </th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {students.map((student) => (
              <tr key={student.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900 dark:text-white">
                    {student.name}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                  {student.studentNumber}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <div className="flex items-center justify-center gap-1 sm:gap-2">
                    <button
                      onClick={() => handleStatusChange(student.id, 'present')}
                      className={`p-2 rounded-lg transition ${attendance[student.id] === 'present'
                        ? 'bg-green-100 text-green-600 dark:bg-green-900/30 border border-green-300 dark:border-green-700'
                        : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`}
                      title="Present"
                    >
                      <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6" />
                    </button>
                    <button
                      onClick={() => handleStatusChange(student.id, 'late')}
                      className={`p-2 rounded-lg transition ${attendance[student.id] === 'late'
                        ? 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 border border-yellow-300 dark:border-yellow-700'
                        : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`}
                      title="Late"
                    >
                      <Clock className="h-5 w-5 sm:h-6 sm:w-6" />
                    </button>
                    <button
                      onClick={() => handleStatusChange(student.id, 'excused')}
                      className={`p-2 rounded-lg transition ${attendance[student.id] === 'excused'
                        ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 border border-blue-300 dark:border-blue-700'
                        : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`}
                      title="Excused"
                    >
                      <HelpCircle className="h-5 w-5 sm:h-6 sm:w-6" />
                    </button>
                    <button
                      onClick={() => handleStatusChange(student.id, 'absent')}
                      className={`p-2 rounded-lg transition ${attendance[student.id] === 'absent'
                        ? 'bg-red-100 text-red-600 dark:bg-red-900/30 border border-red-300 dark:border-red-700'
                        : 'text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`}
                      title="Absent"
                    >
                      <XCircle className="h-5 w-5 sm:h-6 sm:w-6" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleSubmit}
          disabled={bulkMarkAttendance.isPending}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold flex items-center gap-2 disabled:opacity-50"
        >
          {bulkMarkAttendance.isPending && <Loader2 className="h-5 w-5 animate-spin" />}
          {bulkMarkAttendance.isPending ? 'Submitting...' : 'Submit Attendance'}
        </button>
      </div>
    </div>
  );
}