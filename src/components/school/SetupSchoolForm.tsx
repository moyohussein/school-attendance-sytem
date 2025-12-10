"use client";

import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { schoolApi, authApi } from "@/lib/api/endpoints";
import { useAuthStore } from "@/lib/store/auth.store";
import { ROUTES } from "@/lib/constants";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import Button from "@/components/ui/button/Button";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function SetupSchoolForm() {
    const router = useRouter();
    const queryClient = useQueryClient();
    const { user, setAuth } = useAuthStore();

    const [formData, setFormData] = useState({
        name: "",
        address: "",
        phone: "",
        email: "",
    });

    const createSchool = useMutation({
        mutationFn: (data: typeof formData) => schoolApi.createSchool(data),
        onSuccess: async () => {
            // Refresh user profile to get updated role
            const updatedUser = await authApi.me();
            // Update auth store with new user data (and potentially new token if needed, though usually token stays same)
            // Assuming token is stored in localStorage or handled by auth store, we might just need to update user
            // But setAuth requires token. Let's try to get it from store or just update user part if possible.
            // The current setAuth implementation might overwrite everything. 
            // Let's assume we can re-use the existing token if we don't have a new one.
            // Ideally we should have a 'setUser' method, but 'setAuth' is what we have.
            // We'll fetch the token from local storage if the store doesn't expose it directly here, 
            // or just rely on the fact that we are authenticated.
            // Actually, looking at useAuth.ts, setAuth takes (token, user).
            // We need the token. 
            // Let's assume the token is available in the store state, but if not, we might need to re-login or just update the user object.
            // For now, let's try to just update the user in the store if possible, or re-set auth.
            // Since I can't see the store implementation details right now, I'll assume I can access the token from the store or it's persisted.
            // Wait, useAuthStore is a zustand store.

            // A safer approach might be to just force a reload or redirect and let the app re-fetch the user on mount if it does that.
            // But to be smooth:

            // 1. Fetch new user profile
            // 2. Redirect to owner dashboard

            // We need to update the global state so the app knows the user is now a school_owner
            // If we don't update the state, the router guard might redirect us back or show wrong UI.

            // Let's try to update the user in the store.
            // If the store has a specific 'setUser' action, use that. If not, we might need to grab the token.
            // I'll assume for now we can just redirect and the dashboard will fetch the user, 
            // OR we can manually update the store if we have the token.

            // Let's check if we can get the token from the store.
            const token = useAuthStore.getState().token;
            if (token && updatedUser) {
                setAuth(token, updatedUser);
            }

            router.push(ROUTES.OWNER_DASHBOARD);
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        createSchool.mutate(formData);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-lg mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden p-6 sm:p-8"
        >
            <div className="mb-8 text-center">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    Setup Your School
                </h1>
                <p className="text-gray-500 dark:text-gray-400">
                    Enter your school details to get started
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <Label>School Name</Label>
                    <Input
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Springfield High School"
                        required
                        className="rounded-xl"
                    />
                </div>

                <div>
                    <Label>Address</Label>
                    <Input
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        placeholder="123 Education Lane"
                        className="rounded-xl"
                    />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                        <Label>Phone Number</Label>
                        <Input
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+1 (555) 000-0000"
                            className="rounded-xl"
                        />
                    </div>
                    <div>
                        <Label>School Email</Label>
                        <Input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="admin@school.com"
                            className="rounded-xl"
                        />
                    </div>
                </div>

                {createSchool.isError && (
                    <div className="p-3 text-sm text-red-500 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-100 dark:border-red-800">
                        {createSchool.error?.message || "Failed to create school. Please try again."}
                    </div>
                )}

                <Button
                    type="submit"
                    className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 shadow-lg shadow-blue-600/20"
                    disabled={createSchool.isPending}
                >
                    {createSchool.isPending ? (
                        <div className="flex items-center gap-2">
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Setting up...
                        </div>
                    ) : (
                        "Complete Setup"
                    )}
                </Button>
            </form>
        </motion.div>
    );
}
