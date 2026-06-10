'use client';

import { db } from '@/config/firebase';
import { useAuth } from '@/features/auth/AuthProvider';
import { ThirdPartyServicesEditor } from '@/features/privacy/components/ThirdPartyServicesEditor';
import { defaultPrivacyPolicy } from '@/lib/defaultPrivacyPolicy';
import type { PrivacyPolicyContent, PrivacyPolicyDocument } from '@/lib/privacyPolicyTypes';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '@/config/firebase';

const shortFields: Array<{ key: keyof PrivacyPolicyContent; label: string; type?: string }> = [
  { key: 'appName', label: 'App name' },
  { key: 'developerName', label: 'Developer name' },
  { key: 'contactEmail', label: 'Contact email', type: 'email' },
  { key: 'websiteUrl', label: 'Website URL', type: 'url' },
  { key: 'effectiveDate', label: 'Effective date', type: 'date' },
  { key: 'lastUpdatedDate', label: 'Last updated date', type: 'date' },
];

const longFields: Array<{ key: keyof PrivacyPolicyContent; label: string }> = [
  { key: 'introduction', label: 'Introduction' },
  { key: 'dataCollectionSummary', label: 'Data collection summary' },
  { key: 'personalDataCollected', label: 'Personal data collected' },
  { key: 'localStorage', label: 'Local storage' },
  { key: 'firebaseFirestore', label: 'Firebase Firestore' },
  { key: 'firebaseMessaging', label: 'Firebase Messaging' },
  { key: 'cloudinary', label: 'Cloudinary' },
  { key: 'sharingFeatures', label: 'Sharing features' },
  { key: 'inAppReview', label: 'In-app review' },
  { key: 'howDataIsUsed', label: 'How data is used' },
  { key: 'dataSharing', label: 'Data sharing' },
  { key: 'dataRetention', label: 'Data retention' },
  { key: 'dataDeletion', label: 'Data deletion' },
  { key: 'userChoices', label: 'User choices' },
  { key: 'childrenPrivacy', label: 'Children privacy' },
  { key: 'security', label: 'Security' },
  { key: 'internationalTransfer', label: 'International transfer' },
  { key: 'changesToPolicy', label: 'Changes to policy' },
  { key: 'googlePlayDataSafety', label: 'Google Play Data Safety' },
  { key: 'contactSection', label: 'Contact section' },
];

export function PrivacyPolicyEditor() {
  const { user } = useAuth();
  const [policy, setPolicy] = useState<PrivacyPolicyContent>(defaultPrivacyPolicy);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [usingDefault, setUsingDefault] = useState(false);

  useEffect(() => {
    const loadPolicy = async () => {
      setLoading(true);
      setError(null);

      try {
        const snapshot = await getDoc(doc(db, 'privacy_policy', 'current'));
        if (snapshot.exists()) {
          const data = snapshot.data() as PrivacyPolicyDocument;
          setPolicy({ ...defaultPrivacyPolicy, ...data.content });
          setUsingDefault(false);
        } else {
          setPolicy(defaultPrivacyPolicy);
          setUsingDefault(true);
        }
      } catch (loadError) {
        const message = loadError instanceof Error ? loadError.message : 'Failed to load policy.';
        setError(message);
        setPolicy(defaultPrivacyPolicy);
        setUsingDefault(true);
      } finally {
        setLoading(false);
      }
    };

    void loadPolicy();
  }, []);

  const updateField = (key: keyof PrivacyPolicyContent, value: string) => {
    setPolicy((current) => ({ ...current, [key]: value }));
    setSuccess(null);
  };

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    setSuccess(null);

    try {
      await setDoc(doc(db, 'privacy_policy', 'current'), {
        content: policy,
        updatedAt: serverTimestamp(),
        updatedBy: user?.email ?? 'unknown',
      });
      setUsingDefault(false);
      setSuccess('Privacy Policy saved successfully. Public page will now show the updated content.');
    } catch (saveError) {
      const message = saveError instanceof Error ? saveError.message : 'Failed to save policy.';
      setError(message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <AdminShell><StatusCard title="Loading policy" message="Fetching current policy from Firestore..." /></AdminShell>;
  }

  return (
    <AdminShell>
      <div className="mb-6 flex flex-col gap-4 rounded-3xl bg-white p-5 shadow-soft ring-1 ring-slate-100 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="mb-2 inline-flex rounded-full bg-accent-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent-700">
            Admin editor
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">Privacy Policy Editor</h1>
          <p className="mt-2 text-sm text-slate-600">Signed in as {user?.email}</p>
          {usingDefault ? <p className="mt-2 text-sm text-amber-700">Firestore document not found. Editing default content.</p> : null}
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Link href="/privacy-policy" target="_blank" className="rounded-xl border border-slate-200 px-4 py-2 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
            View Policy
          </Link>
          <button onClick={() => signOut(auth)} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50">
            Logout
          </button>
          <button onClick={handleSave} disabled={saving} className="rounded-xl bg-accent-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-accent-700 disabled:cursor-not-allowed disabled:opacity-60">
            {saving ? 'Saving...' : 'Save Policy'}
          </button>
        </div>
      </div>

      {error ? <Alert tone="error" message={error} /> : null}
      {success ? <Alert tone="success" message={success} /> : null}

      <form className="space-y-5" onSubmit={(event) => event.preventDefault()}>
        <div className="grid gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200/70 sm:grid-cols-2 sm:p-5">
          {shortFields.map((field) => (
            <label key={field.key} className="text-sm font-medium text-slate-700">
              {field.label}
              <input
                type={field.type ?? 'text'}
                value={String(policy[field.key] ?? '')}
                onChange={(event) => updateField(field.key, event.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-950 focus:border-accent-500 focus:ring-2 focus:ring-accent-100"
              />
            </label>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {longFields.map((field) => (
            <label key={field.key} className="rounded-2xl border border-slate-200 bg-white p-4 text-sm font-medium text-slate-700 shadow-sm sm:p-5">
              {field.label}
              <textarea
                value={String(policy[field.key] ?? '')}
                onChange={(event) => updateField(field.key, event.target.value)}
                rows={7}
                className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm leading-6 text-slate-950 focus:border-accent-500 focus:ring-2 focus:ring-accent-100"
              />
            </label>
          ))}
        </div>

        <ThirdPartyServicesEditor
          services={policy.thirdPartyServices}
          onChange={(thirdPartyServices) => {
            setPolicy((current) => ({ ...current, thirdPartyServices }));
            setSuccess(null);
          }}
        />

        <div className="sticky bottom-4 flex justify-end rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-soft backdrop-blur">
          <button onClick={handleSave} disabled={saving} className="rounded-xl bg-accent-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent-700 disabled:cursor-not-allowed disabled:opacity-60">
            {saving ? 'Saving...' : 'Save Policy'}
          </button>
        </div>
      </form>
    </AdminShell>
  );
}

function AdminShell({ children }: { children: React.ReactNode }) {
  return <main className="min-h-screen bg-gradient-to-br from-accent-50 via-white to-slate-100 px-4 py-8 sm:px-6 lg:px-8"><div className="mx-auto max-w-6xl">{children}</div></main>;
}

function StatusCard({ title, message }: { title: string; message: string }) {
  return <section className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-slate-100"><h1 className="text-xl font-bold text-slate-950">{title}</h1><p className="mt-2 text-sm text-slate-600">{message}</p></section>;
}

function Alert({ tone, message }: { tone: 'error' | 'success'; message: string }) {
  const styles = tone === 'error' ? 'border-red-200 bg-red-50 text-red-700' : 'border-accent-100 bg-accent-50 text-accent-700';
  return <div className={`mb-4 rounded-2xl border px-4 py-3 text-sm font-medium ${styles}`}>{message}</div>;
}
