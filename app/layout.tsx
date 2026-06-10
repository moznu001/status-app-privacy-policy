import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/features/auth/AuthProvider';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for the mobile application.',
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
