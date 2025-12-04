'use client';

import { useUser } from '@/firebase';
import { Header } from '@/components/layout/Header';
import { SignIn } from '@/components/SignIn';

type AppLayoutProps = {
  children: React.ReactNode;
};

export function AppLayout({ children }: AppLayoutProps) {
  const { user, loading } = useUser();

  if (loading) {
    // You can render a loading spinner here
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-lg font-semibold">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <SignIn />;
  }

  return (
    <>
      <Header />
      {children}
    </>
  );
}
