'use client';

import { useState } from 'react';
import { X, Loader2 } from 'lucide-react';
import { useAuthStore } from '@/lib/store/auth.store';
import { useInviteTeacher } from '@/lib/hooks/useTeachers';

interface InviteTeacherModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function InviteTeacherModal({ isOpen, onClose }: InviteTeacherModalProps) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
    });

    const user = useAuthStore((state) => state.user);
    const inviteTeacher = useInviteTeacher();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        inviteTeacher.mutate(formData, {
            onSuccess: () => {
                setFormData({ name: '', email: '' });
                onClose();
            },
        });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl max-w-md w-full p-6">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Invite Teacher
                    </h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        <X className="h-6 w-6" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Teacher Name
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
                            disabled={inviteTeacher.isPending}
                            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                            {inviteTeacher.isPending && (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            )}
                            Send Invitation
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
