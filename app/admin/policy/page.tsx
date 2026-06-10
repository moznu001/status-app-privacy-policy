import { AuthGuard } from '@/features/auth/AuthGuard';
import { PrivacyPolicyEditor } from '@/features/privacy/components/PrivacyPolicyEditor';

export const metadata = {
  title: 'Admin Policy Editor',
  robots: { index: false, follow: false },
};

export default function AdminPolicyPage() {
  return (
    <AuthGuard>
      <PrivacyPolicyEditor />
    </AuthGuard>
  );
}
