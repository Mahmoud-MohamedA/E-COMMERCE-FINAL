// app/auth/verify-code/page.tsx

"use client";
import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import AuthFormWrapper from '@/components/AuthFormWrapper';
import CustomInput from '@/components/CustomInput';

export default function VerifyCodePage() {
    const [resetCode, setResetCode] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            await axios.post('https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode', { resetCode });
            // If the request is successful, navigate to the reset password page
            router.push('/auth/reset-password');
        } catch (error: unknown) {
            if (typeof error === "object" && error && "response" in error) {
                const err = error as { response?: { data?: { message?: string } } };
                setError(err.response?.data?.message || "Invalid code. Please try again.");
            } else {
                setError("Invalid code. Please try again.");
            }
        }

    };

    return (
        <AuthFormWrapper title="Verify Your Code">
            <form onSubmit={handleSubmit}>
                <CustomInput
                    id="resetCode"
                    label="Verification Code"
                    type="text"
                    value={resetCode}
                    onChange={(e) => setResetCode(e.target.value)}
                    required
                />
                {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-slate-500 text-white p-2 rounded mt-4 disabled:opacity-50"
                >
                    {loading ? 'Verifying...' : 'Verify'}
                </button>
            </form>
        </AuthFormWrapper>
    );
}