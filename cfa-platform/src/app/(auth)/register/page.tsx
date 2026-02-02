'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { registerSchema, type RegisterFormData } from '@/lib/validations/auth';
import { createClient } from '@/lib/supabase/client';

export default function RegisterPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const defaultRole = searchParams.get('role') as 'shipper' | 'carrier' | null;

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedRole, setSelectedRole] = useState<'shipper' | 'carrier'>(defaultRole || 'shipper');

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: defaultRole || 'shipper',
      acceptTerms: false,
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true);
    setError(null);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          data: {
            first_name: data.firstName,
            last_name: data.lastName,
            role: data.role,
            company_name: data.companyName,
            phone: data.phone,
            abn: data.abn,
          },
        },
      });

      if (error) {
        setError(error.message);
        return;
      }

      router.push('/dashboard');
      router.refresh();
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRoleSelect = (role: 'shipper' | 'carrier') => {
    setSelectedRole(role);
    setValue('role', role);
  };

  return (
    <Card className="border-white/10 bg-white/5 backdrop-blur">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl text-white">Create an account</CardTitle>
        <CardDescription className="text-gray-400">
          Join CFA and start saving on freight today
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {error && (
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* Role Selection */}
          <div className="space-y-2">
            <Label className="text-gray-300">I am a</Label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleRoleSelect('shipper')}
                className={`p-4 rounded-xl border-2 transition-all ${
                  selectedRole === 'shipper'
                    ? 'border-cfa-blue bg-cfa-blue/10'
                    : 'border-white/10 bg-white/5 hover:border-white/20'
                }`}
              >
                <div className="text-2xl mb-2">📦</div>
                <div className={`font-medium ${selectedRole === 'shipper' ? 'text-cfa-blue' : 'text-white'}`}>
                  Shipper
                </div>
                <div className="text-xs text-gray-500 mt-1">I have freight to move</div>
              </button>
              <button
                type="button"
                onClick={() => handleRoleSelect('carrier')}
                className={`p-4 rounded-xl border-2 transition-all ${
                  selectedRole === 'carrier'
                    ? 'border-cfa-green bg-cfa-green/10'
                    : 'border-white/10 bg-white/5 hover:border-white/20'
                }`}
              >
                <div className="text-2xl mb-2">🚚</div>
                <div className={`font-medium ${selectedRole === 'carrier' ? 'text-cfa-green' : 'text-white'}`}>
                  Carrier
                </div>
                <div className="text-xs text-gray-500 mt-1">I transport freight</div>
              </button>
            </div>
            <input type="hidden" {...register('role')} />
            {errors.role && (
              <p className="text-sm text-red-500">{errors.role.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="firstName" className="text-gray-300">First Name</Label>
              <Input
                id="firstName"
                placeholder="John"
                className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                {...register('firstName')}
                error={errors.firstName?.message}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName" className="text-gray-300">Last Name</Label>
              <Input
                id="lastName"
                placeholder="Smith"
                className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                {...register('lastName')}
                error={errors.lastName?.message}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-gray-300">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="you@company.com"
              className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
              {...register('email')}
              error={errors.email?.message}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="companyName" className="text-gray-300">Company Name</Label>
            <Input
              id="companyName"
              placeholder="Acme Logistics Pty Ltd"
              className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
              {...register('companyName')}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-300">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Min 8 characters"
                className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                {...register('password')}
                error={errors.password?.message}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-gray-300">Confirm</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="Confirm password"
                className="bg-white/5 border-white/10 text-white placeholder:text-gray-500"
                {...register('confirmPassword')}
                error={errors.confirmPassword?.message}
              />
            </div>
          </div>

          <div className="flex items-start gap-2">
            <input
              type="checkbox"
              id="acceptTerms"
              className="mt-1 rounded border-white/20 bg-white/5 text-cfa-blue focus:ring-cfa-blue"
              {...register('acceptTerms')}
            />
            <label htmlFor="acceptTerms" className="text-sm text-gray-400">
              I agree to the{' '}
              <Link href="/terms" className="text-cfa-blue hover:underline">
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link href="/privacy" className="text-cfa-blue hover:underline">
                Privacy Policy
              </Link>
            </label>
          </div>
          {errors.acceptTerms && (
            <p className="text-sm text-red-500">{errors.acceptTerms.message}</p>
          )}

          <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
            Create Account
          </Button>

          <p className="text-center text-sm text-gray-400">
            Already have an account?{' '}
            <Link href="/login" className="text-cfa-blue hover:underline font-medium">
              Sign in
            </Link>
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
