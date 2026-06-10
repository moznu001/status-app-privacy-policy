'use client';

import { db } from '@/config/firebase';
import { PrivacyPolicyView } from '@/features/privacy/components/PrivacyPolicyView';
import { defaultPrivacyPolicy } from '@/lib/defaultPrivacyPolicy';
import type { PrivacyPolicyDocument } from '@/lib/privacyPolicyTypes';
import { doc, getDoc } from 'firebase/firestore';
import { useEffect, useState } from 'react';

export default function PrivacyPolicyClient() {
  const [policy, setPolicy] = useState(defaultPrivacyPolicy);
  const [loading, setLoading] = useState(true);
  const [usingDefault, setUsingDefault] = useState(false);

  useEffect(() => {
    const loadPolicy = async () => {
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
      } catch {
        setPolicy(defaultPrivacyPolicy);
        setUsingDefault(true);
      } finally {
        setLoading(false);
      }
    };

    void loadPolicy();
  }, []);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-accent-50 via-white to-slate-100 px-4">
        <section className="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-slate-100">
          <h1 className="text-xl font-bold text-slate-950">Privacy Policy</h1>
          <p className="mt-2 text-sm text-slate-600">Loading policy...</p>
        </section>
      </main>
    );
  }

  return <PrivacyPolicyView policy={policy} usingDefault={usingDefault} />;
}
