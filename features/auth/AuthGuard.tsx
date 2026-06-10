'use client';

import { auth, googleProvider } from '@/config/firebase';
import { useAuth } from '@/features/auth/AuthProvider';
import { signInWithPopup, signOut } from 'firebase/auth';
import { useState } from 'react';

type AuthGuardProps = {
  children: React.ReactNode;
};

export function AuthGuard({ children }: AuthGuardProps) {
  const { user, loading, isAdmin, adminEmails } = useAuth();
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  const handleLogin = async () => {
    setAuthError(null);
    setSigningIn(true);

    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Google login failed.';
      setAuthError(message);
    } finally {
      setSigningIn(false);
    }
  };

  if (loading) {
    return <CenteredCard title="Loading admin panel" description="Checking authentication status..." />;
  }

  if (!user) {
    return (
      <CenteredCard
        title="Admin Login"
        description="Sign in with an authorized Google account to edit the Privacy Policy."
      >
        <button
          onClick={handleLogin}
          disabled={signingIn}
          className="w-full rounded-xl bg-accent-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-accent-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {signingIn ? 'Signing in...' : 'Continue with Google'}
        </button>
        {authError ? <p className="mt-4 text-sm text-red-600">{authError}</p> : null}
      </CenteredCard>
    );
  }

  if (!isAdmin) {
    return (
      <CenteredCard
        title="Access denied"
        description="Your Google account is authenticated, but it is not listed as an allowed admin email."
      >
        <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
          <p className="font-medium text-slate-900">Signed in as</p>
          <p>{user.email}</p>
          <p className="mt-3 font-medium text-slate-900">Allowed admins</p>
          <p>{adminEmails.length ? adminEmails.join(', ') : 'No admin emails configured.'}</p>
        </div>
        <button
          onClick={() => signOut(auth)}
          className="mt-4 w-full rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          Logout
        </button>
      </CenteredCard>
    );
  }

  return <>{children}</>;
}

function CenteredCard({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-accent-50 via-white to-slate-100 px-4 py-10">
      <section className="w-full max-w-md rounded-3xl bg-white p-6 shadow-soft ring-1 ring-slate-100 sm:p-8">
        <div className="mb-6 inline-flex rounded-full bg-accent-100 px-3 py-1 text-xs font-semibold text-accent-700">
          Privacy Policy Admin
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-950">{title}</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
        <div className="mt-6">{children}</div>
      </section>
    </main>
  );
}
