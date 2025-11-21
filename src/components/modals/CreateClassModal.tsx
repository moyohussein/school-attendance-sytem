'use client';

import { useState, useEffect } from 'react';
import { X, Loader2 } from 'lucide-react';
import { useAuthStore } from '@/lib/store/auth.store';
import { useCreateClass, useUpdateClass } from '@/lib/hooks/useClasses';

interface CreateClassModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingClass?: any;
}

export function CreateClassModal({ isOpen, onClose, editingClass }: CreateClassModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    grade: '',
    teacherId: '',
  });
  
  const user = useAuthStore((state) => state.user);
  const createClass = useCreateClass(user?.schoolId || '');
  const updateClass = useUpdateClass();

  useEffect(() => {
    if (editingClass) {
      setFormData({
        name: editingClass.name,
        grade: editingClass.grade,
        teacherId: editingClass.teacherId || '',
      });
    } else {
      setFormData({ name: '', grade: '', teacherId: '' });
    }
  }, [editingClass]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingClass) {
      updateClass.mutate({ id: editingClass.id, data: formData }, {
        onSuccess: () => onClose(),
      });
    } else {
      createClass.mutate(formData, {
        onSuccess: () => onClose(),
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {editingClass ? 'Edit Class' : 'Create Class'}
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Class Name
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Grade
            </label>
            <input
              type="text"
              value={formData.grade}
              onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={createClass.isPending || updateClass.isPending}
              className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {(createClass.isPending || updateClass.isPending) && (
                <Loader2 className="h-4 w-4 animate-spin" />
              )}
              {editingClass ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
