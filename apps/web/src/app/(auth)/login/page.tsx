'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/api-client';
import { Train, Mail, Lock, AlertCircle, Sparkles } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const res = await api.post<any>('/auth/login', { email, password });
      if (res.success && res.data) {
        localStorage.setItem('railpulse_token', res.data.tokens.accessToken);
        localStorage.setItem('railpulse_user', JSON.stringify(res.data.user));
        router.push('/');
      } else {
        setError(res.error?.message || 'Login failed. Please check your credentials.');
      }
    } catch (err: any) {
      setError(err.message || 'An error occurred during sign in.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickFill = (demoEmail: string) => {
    setEmail(demoEmail);
    setPassword('RailPulse@2026!');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-rail-700 text-white shadow-lg shadow-rail-700/20">
            <Train className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome back</h1>
          <p className="text-sm text-slate-500">Sign in to your RailPulse account</p>
        </div>

        <Card className="shadow-lg border-slate-200">
          <CardHeader className="space-y-1 pb-4">
            <CardTitle className="text-lg">Sign In</CardTitle>
            <CardDescription>Enter your email and password below</CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {error && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-sm">
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-700">Email Address</label>
                <Input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  icon={<Mail className="h-4 w-4" />}
                  required
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700">Password</label>
                  <a href="#" className="text-xs text-rail-700 hover:underline">
                    Forgot password?
                  </a>
                </div>
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  icon={<Lock className="h-4 w-4" />}
                  required
                />
              </div>

              <Button type="submit" size="lg" className="w-full" isLoading={isLoading}>
                Sign In
              </Button>
            </form>

            {/* Demo Quick-Fill Helpers */}
            <div className="pt-3 border-t border-slate-100">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium mb-2">
                <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                <span>Quick-fill demo roles:</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickFill('passenger@railpulse.app')}
                  className="px-2 py-1.5 text-xs rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700"
                >
                  Passenger
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickFill('operator@railpulse.app')}
                  className="px-2 py-1.5 text-xs rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700"
                >
                  Operator
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickFill('admin@railpulse.app')}
                  className="px-2 py-1.5 text-xs rounded border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700"
                >
                  Admin
                </button>
              </div>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-xs text-slate-500">
          Don&apos;t have an account?{' '}
          <Link href="/register" className="font-semibold text-rail-700 hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
