import SignUpForm from "@/components/auth/SignUpForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign Up | AttendEase",
  description: "Create your AttendEase account",
};

export default function RegisterPage() {
  return <SignUpForm />;
}
