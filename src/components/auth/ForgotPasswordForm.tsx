"use client";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import Button from "@/components/ui/button/Button";
import { ChevronLeftIcon } from "@/icons";
import Link from "next/link";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { authApi } from "@/lib/api/endpoints";
import { Loader2, Mail, CheckCircle } from "lucide-react";
import { ROUTES } from "@/lib/constants";

export default function ForgotPasswordForm() {
    const [email, setEmail] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        try {
            await authApi.forgotPassword(email);
            setIsSuccess(true);
        } catch (err) {
            setError("Failed to send reset link. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    if (isSuccess) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col flex-1 w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden"
            >
                <div className="w-full max-w-md mx-auto p-8 text-center">
                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        Check your email
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-8">
                        We have sent a password reset link to <strong>{email}</strong>.
                        Please check your inbox and follow the instructions.
                    </p>
                    <Link
                        href={ROUTES.LOGIN}
                        className="inline-flex items-center justify-center w-full px-4 py-3 text-sm font-medium text-white transition rounded-xl bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/20"
                    >
                        Back to Sign In
                    </Link>
                    <div className="mt-6">
                        <button
                            onClick={() => setIsSuccess(false)}
                            className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
                        >
                            Didn't receive the email? Click to try again
                        </button>
                    </div>
                </div>
            </motion.div>
        );
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col flex-1 w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden"
        >
            <div className="w-full max-w-md mx-auto p-6 sm:p-8">
                <div className="mb-6">
                    <Link
                        href={ROUTES.LOGIN}
                        className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 gap-1 group"
                    >
                        <ChevronLeftIcon className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                        Back to Sign In
                    </Link>
                </div>

                <div className="flex flex-col justify-center flex-1 w-full">
                    <div className="mb-8 text-center">
                        <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center mx-auto mb-4 text-blue-600 dark:text-blue-400">
                            <Mail className="w-6 h-6" />
                        </div>
                        <h1 className="mb-2 font-bold text-gray-900 text-2xl dark:text-white tracking-tight">
                            Forgot Password?
                        </h1>
                        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs mx-auto">
                            Enter your email address and we'll send you a link to reset your password.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="space-y-5">
                            <div>
                                <Label>Email Address</Label>
                                <Input
                                    type="email"
                                    placeholder="name@company.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="rounded-xl border-gray-200 focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-900 dark:border-gray-700"
                                />
                            </div>

                            {error && (
                                <div className="p-3 text-sm text-red-500 bg-red-50 dark:bg-red-900/20 rounded-lg">
                                    {error}
                                </div>
                            )}

                            <div>
                                <Button
                                    className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 shadow-lg shadow-blue-600/20 transition-all hover:shadow-blue-600/30"
                                    size="sm"
                                    disabled={isLoading}
                                >
                                    {isLoading ? (
                                        <div className="flex items-center gap-2">
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                            Sending Link...
                                        </div>
                                    ) : (
                                        "Send Reset Link"
                                    )}
                                </Button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </motion.div>
    );
}
