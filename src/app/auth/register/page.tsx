'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import toast from 'react-hot-toast';

import AuthFormWrapper from '@/components/AuthFormWrapper';
import CustomInput from '@/components/CustomInput';
import LoadingLink from '@/components/LoadingLink';
import { apiRequest } from '@/lib/api';
import { useUI } from '@/context/UIContext';

// Validation schema
const registerSchema = yup.object().shape({
  name: yup.string().required('Full name is required'),
  email: yup.string().email('Invalid email format').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
  rePassword: yup.string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Password confirmation is required'),
  phone: yup.string().matches(/^(01)[0-2,5]{1}[0-9]{8}$/, 'Invalid phone number format').required('Phone number is required'),
});

type FormData = yup.InferType<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const { showLoader, hideLoader } = useUI();
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(registerSchema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    showLoader('register'); // استخدام ID مخصوص للـ register
    setApiError(null);
    
    try {
      const response = await apiRequest('POST', '/auth/signup', {
        name: data.name,
        email: data.email,
        password: data.password,
        rePassword: data.rePassword,
        phone: data.phone,
      });

      if (response.message === 'success') {
        toast.success('Registration successful! Please login.');
        router.push('/auth/login');
      } else {
        setApiError(response.message || 'Registration failed.');
      }
    } catch (error) {
      if (error instanceof Error) {
        setApiError(error.message);
      } else {
        setApiError('An unexpected error occurred. Please try again.');
      }
    } finally {
      setLoading(false);
      hideLoader('register'); // نفس الـ ID
    }
  };

  return (
    <AuthFormWrapper title="Create a New Account">
      <p className="text-center text-gray-500 mb-8 -mt-6">
        Join us and start shopping!
      </p>

      <form onSubmit={handleSubmit(onSubmit)}>
        <CustomInput
          label="Full Name"
          id="name"
          type="text"
          placeholder="John Doe"
          {...register('name')}
          error={errors.name?.message}
        />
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
        <CustomInput
          label="Confirm Password"
          id="rePassword"
          type="password"
          placeholder="••••••••"
          {...register('rePassword')}
          error={errors.rePassword?.message}
        />
        <CustomInput
          label="Phone Number"
          id="phone"
          type="tel"
          placeholder="01xxxxxxxxx"
          {...register('phone')}
          error={errors.phone?.message}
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
            {loading ? 'Registering...' : 'Register'}
          </button>
        </div>

        <div className="text-center mt-6">
          <p className="text-sm text-gray-600">
            Already have an account?{' '}
            <LoadingLink href="/auth/login" className="font-bold text-slate-500 hover:text-slate-700">
              Login
            </LoadingLink>
          </p>
        </div>
      </form>
    </AuthFormWrapper>
  );
}