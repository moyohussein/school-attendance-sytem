import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Forgot Password | AttendEase",
    description: "Reset your password for AttendEase",
};

export default function ForgotPasswordPage() {
    return <ForgotPasswordForm />;
}
