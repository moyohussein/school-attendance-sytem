import SignInForm from "@/components/auth/SignInForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign In | AttendEase",
  description: "Sign in to your AttendEase account",
};

export default function LoginPage() {
  return <SignInForm />;
}
