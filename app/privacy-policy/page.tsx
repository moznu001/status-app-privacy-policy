import type { Metadata } from 'next';
import PrivacyPolicyClient from './PrivacyPolicyClient';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for the mobile application.',
  openGraph: {
    title: 'Privacy Policy',
    description: 'Privacy Policy for the mobile application.',
    type: 'website',
  },
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyClient />;
}
