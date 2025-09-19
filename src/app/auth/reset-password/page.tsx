"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import AuthFormWrapper from "@/components/AuthFormWrapper";
import CustomInput from "@/components/CustomInput";
import axios from "axios";

export default function ResetPasswordPage() {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    if (!email.trim() || !newPassword.trim()) {
      setError("Email and new password are required.");
      setLoading(false);
      return;
    }

    try {
      await axios.put("https://ecommerce.routemisr.com/api/v1/auth/resetPassword", {
        email,
        newPassword,
      });

      router.push("/auth/login");
    } catch {
      // No variable needed here, as we are not using the error object.
      setError("Failed to reset password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthFormWrapper title="Reset Your Password">
      <form onSubmit={handleSubmit}>
        <CustomInput
          id="email"
          label="Email Address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <CustomInput
          id="newPassword"
          label="New Password"
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
        />

        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-slate-500 text-white p-2 rounded mt-4 disabled:opacity-50"
        >
          {loading ? "Resetting..." : "Reset Password"}
        </button>
      </form>
    </AuthFormWrapper>
  );
}