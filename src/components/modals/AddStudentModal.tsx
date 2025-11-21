'use client';

import { useState, useEffect } from 'react';
import { X, Loader2 } from 'lucide-react';
import { useAuthStore } from '@/lib/store/auth.store';
import { useCreateStudent, useUpdateStudent } from '@/lib/hooks/useStudents';
import { useClasses } from '@/lib/hooks/useClasses';

interface AddStudentModalProps {
    isOpen: boolean;
    onClose: () => void;
    editingStudent?: any;
}

export function AddStudentModal({ isOpen, onClose, editingStudent }: AddStudentModalProps) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        studentNumber: '',
        grade: '',
        classId: '',
    });

    const user = useAuthStore((state) => state.user);
    const { data: classes } = useClasses(user?.schoolId || '');
    const createStudent = useCreateStudent(user?.schoolId || '');
    const updateStudent = useUpdateStudent();

    useEffect(() => {
        if (editingStudent) {
            setFormData({
                name: editingStudent.name,
                email: editingStudent.email,
                studentNumber: editingStudent.studentNumber,
                grade: editingStudent.grade,
                classId: editingStudent.classId,
            });
        } else {
            setFormData({ name: '', email: '', studentNumber: '', grade: '', classId: '' });
        }
    }, [editingStudent]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingStudent) {
            updateStudent.mutate({ id: editingStudent.id, data: formData }, {
                onSuccess: () => onClose(),
            });
        } else {
            createStudent.mutate(formData, {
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
                        {editingStudent ? 'Edit Student' : 'Add Student'}
                    </h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        <X className="h-6 w-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Full Name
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
                            Email Address
                        </label>
                        <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Student Number
                        </label>
                        <input
                            type="text"
                            value={formData.studentNumber}
                            onChange={(e) => setFormData({ ...formData, studentNumber: e.target.value })}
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

                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Class
                        </label>
                        <select
                            value={formData.classId}
                            onChange={(e) => setFormData({ ...formData, classId: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                            required
                        >
                            <option value="">Select a class</option>
                            {classes?.map((cls) => (
                                <option key={cls.id} value={cls.id}>
                                    {cls.name}
                                </option>
                            ))}
                        </select>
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
                            disabled={createStudent.isPending || updateStudent.isPending}
                            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                            {(createStudent.isPending || updateStudent.isPending) && (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            )}
                            {editingStudent ? 'Update' : 'Add Student'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
