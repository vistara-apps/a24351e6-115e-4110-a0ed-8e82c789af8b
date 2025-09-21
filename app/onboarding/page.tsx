'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useMiniKit } from '@coinbase/minikit';
import { OnboardingFlow } from '@/components/onboarding/OnboardingFlow';
import { AppShell } from '@/components/layout/AppShell';

export default function OnboardingPage() {
  const { context } = useMiniKit();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is already onboarded
    const isOnboarded = localStorage.getItem('tunesphere_onboarded');
    const user = context?.user;

    if (isOnboarded && user) {
      router.push('/');
      return;
    }

    setIsLoading(false);
  }, [context, router]);

  if (isLoading) {
    return (
      <AppShell>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-text-secondary">Loading...</p>
          </div>
        </div>
      </AppShell>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <OnboardingFlow />
    </div>
  );
}

