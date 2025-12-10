"use client";
import Checkbox from "@/components/form/input/Checkbox";
import Input from "@/components/form/input/InputField";
import Label from "@/components/form/Label";
import { ChevronLeftIcon, EyeCloseIcon, EyeIcon } from "@/icons";
import Link from "next/link";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { useRegister } from "@/lib/hooks/useAuth";

import { ROUTES } from "@/lib/constants";

export default function SignUpForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [name, setName] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"school_owner" | "guest">("school_owner");

  const register = useRegister();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    register.mutate({
      name,
      email,
      password,
      schoolName,
      role,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col flex-1 w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden my-4"
    >
      <div className="w-full max-w-md mx-auto p-6 sm:p-8">
        <div className="mb-6">
          <Link
            href={ROUTES.HOME}
            className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400 gap-1 group"
          >
            <ChevronLeftIcon className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to Homepage
          </Link>
        </div>

        <div className="flex flex-col justify-center flex-1 w-full">
          <div>
            <div className="mb-5 sm:mb-8 text-center">
              <h1 className="mb-2 font-bold text-gray-900 text-2xl dark:text-white tracking-tight">
                Create Account
              </h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Join us today and start your journey!
              </p>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* <!-- First Name --> */}
                  <div className="sm:col-span-1">
                    <Label>Full Name</Label>
                    <Input
                      type="text"
                      id="fname"
                      name="fname"
                      placeholder="Enter your first name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="rounded-xl border-gray-200 focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-900 dark:border-gray-700"
                    />
                  </div>
                  {/* <!-- Last Name --> */}
                  <div className="sm:col-span-1">
                    <Label>School Name</Label>
                    <Input
                      type="text"
                      id="lname"
                      name="lname"
                      placeholder="Enter your school name"
                      value={schoolName}
                      onChange={(e) => setSchoolName(e.target.value)}
                      required
                      className="rounded-xl border-gray-200 focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-900 dark:border-gray-700"
                    />
                  </div>
                </div>
                {/* <!-- Email --> */}
                <div>
                  <Label>Email Address</Label>
                  <Input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="rounded-xl border-gray-200 focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-900 dark:border-gray-700"
                  />
                </div>
                {/* <!-- Password --> */}
                <div>
                  <Label>Password</Label>
                  <div className="relative">
                    <Input
                      placeholder="Enter your password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="rounded-xl border-gray-200 focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-900 dark:border-gray-700"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute z-30 -translate-y-1/2 cursor-pointer right-4 top-1/2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
                    >
                      {showPassword ? (
                        <EyeIcon className="w-5 h-5" />
                      ) : (
                        <EyeCloseIcon className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                 </div>

                 {/* Role Selection */}
                 <div>
                   <Label>Account Type</Label>
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                     <button
                       type="button"
                       onClick={() => setRole("school_owner")}
                       className={`p-4 border rounded-xl text-left transition-colors ${
                         role === "school_owner"
                           ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                           : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
                       }`}
                     >
                       <div className="font-medium text-gray-900 dark:text-white">School Owner</div>
                       <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                         Create and manage your school
                       </div>
                     </button>
                     <button
                       type="button"
                       onClick={() => setRole("guest")}
                       className={`p-4 border rounded-xl text-left transition-colors ${
                         role === "guest"
                           ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                           : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
                       }`}
                     >
                       <div className="font-medium text-gray-900 dark:text-white">Guest</div>
                       <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                         Explore the platform first
                       </div>
                     </button>
                   </div>
                 </div>

                 {register.isError && (
                  <div className="p-3 text-sm text-red-500 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-100 dark:border-red-800">
                    {register.error?.message || "Registration failed. Please try again."}
                  </div>
                )}

                {/* <!-- Checkbox --> */}
                <div className="flex items-start gap-3">
                  <Checkbox
                    className="w-5 h-5 mt-0.5"
                    checked={isChecked}
                    onChange={setIsChecked}
                  />
                  <p className="inline-block text-sm font-normal text-gray-500 dark:text-gray-400">
                    By creating an account means you agree to the{" "}
                    <span className="text-gray-800 dark:text-white/90 font-medium">
                      Terms and Conditions,
                    </span>{" "}
                    and our{" "}
                    <span className="text-gray-800 dark:text-white font-medium">
                      Privacy Policy
                    </span>
                  </p>
                </div>
                {/* <!-- Button --> */}
                <div>
                  <button
                    className="flex items-center justify-center w-full px-4 py-3 text-sm font-medium text-white transition rounded-xl bg-blue-600 shadow-lg shadow-blue-600/20 hover:bg-blue-700 hover:shadow-blue-600/30 disabled:opacity-70 disabled:cursor-not-allowed"
                    disabled={register.isPending || !isChecked}
                  >
                    {register.isPending ? (
                      <div className="flex items-center gap-2">
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Creating account...
                      </div>
                    ) : (
                      "Sign Up"
                    )}
                  </button>
                </div>
              </div>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Already have an account? {""}
                <Link
                  href={ROUTES.LOGIN}
                  className="font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 hover:underline"
                >
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
