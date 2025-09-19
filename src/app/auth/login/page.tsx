'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

import AuthFormWrapper from '@/components/AuthFormWrapper';
import CustomInput from '@/components/CustomInput';
import LoadingLink from '@/components/LoadingLink';
import { apiRequest } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import { useUI } from '@/context/UIContext';

// Validation schema
const loginSchema = yup.object().shape({
  email: yup.string().email('Invalid email format').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
});

type FormData = yup.InferType<typeof loginSchema>;

export default function LoginPage() {
  const router = useRouter();
  const { login, isAuthenticated, loading: authLoading } = useAuth();
  const { showLoader, hideLoader } = useUI();
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  // Use useEffect to handle redirection after successful login
  useEffect(() => {
    // Check if the user is authenticated and not currently loading the auth state
    if (isAuthenticated && !authLoading) {
      router.push('/home');
    }
  }, [isAuthenticated, authLoading, router]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    showLoader('login');
    setApiError(null);

    try {
      const response = await apiRequest('POST', '/auth/signin', {
        email: data.email,
        password: data.password,
      });

      if (response.token) {
        // Only call the login function to update the auth state
        login(response.token);
        // The useEffect hook will handle the redirection automatically
      } else {
        setApiError(response.message || 'Account not found. Please register first.');
      }
    } catch (error) {
      if (error instanceof Error && error.message.includes('Incorrect email or password')) {
        setApiError('Account not found. Please register first.');
      } else {
        setApiError('An unexpected error occurred. Please try again.');
      }
    } finally {
      setLoading(false);
      hideLoader('login'); 
    }
  };

  if (authLoading || isAuthenticated) {
    // If auth state is still loading or user is already authenticated, don't render the form
    // The useEffect will handle the redirection.
    return (
      <AuthFormWrapper title="Loading...">
        <p className="text-center text-gray-500 mb-8 -mt-6">
          Please wait...
        </p>
      </AuthFormWrapper>
    );
  }

  return (
    <AuthFormWrapper title="Welcome Back!">
      <p className="text-center text-gray-500 mb-8 -mt-6">
        Login to continue to your account.
      </p>

      <form onSubmit={handleSubmit(onSubmit)}>
        <CustomInput
          label="Email Address"
          id="email"
          type="email"
          placeholder="example@mail.com"
          {...register('email')}
          error={errors.email?.message}
        />
        <CustomInput
          label="Password"
          id="password"
          type="password"
          placeholder="••••••••"
          {...register('password')}
          error={errors.password?.message}
        />

        {apiError && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
            <span className="block sm:inline">{apiError}</span>
          </div>
        )}

        <div className="flex items-center justify-between mt-6">
          <button
            type="submit"
            className="w-full bg-slate-500 hover:bg-slate-600 text-white font-bold py-2 px-4 rounded-lg focus:outline-none focus:shadow-outline transition-transform transform hover:scale-105 disabled:bg-gray-400 disabled:scale-100"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </div>

        <div className="text-center mt-6">
          <LoadingLink className="inline-block align-baseline font-bold text-sm text-blue-500 hover:text-blue-800" href="/auth/forgot-password">
            Forgot Password?
          </LoadingLink>
          <p className="text-sm text-gray-600 mt-4">
            Don&apos;t have an account?{' '}
            <LoadingLink href="/auth/register" className="font-bold text-slate-500 hover:text-slate-700">
              Sign up now
            </LoadingLink>
          </p>
        </div>
      </form>
    </AuthFormWrapper>
  );
}
