'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useMiniKit } from '@coinbase/minikit';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Music, Sparkles, Users, Zap } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { WalletConnection } from './WalletConnection';
import { PreferenceSelection } from './PreferenceSelection';
import { TutorialWalkthrough } from './TutorialWalkthrough';

interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  component: React.ComponentType<any>;
}

const steps: OnboardingStep[] = [
  {
    id: 'welcome',
    title: 'Welcome to TuneSphere',
    description: 'Your community-driven music ecosystem awaits',
    icon: Music,
    component: WelcomeStep,
  },
  {
    id: 'wallet',
    title: 'Connect Your Wallet',
    description: 'Link your Base wallet to start tipping artists',
    icon: Zap,
    component: WalletConnection,
  },
  {
    id: 'preferences',
    title: 'Music Preferences',
    description: 'Tell us what you love so we can personalize your experience',
    icon: Sparkles,
    component: PreferenceSelection,
  },
  {
    id: 'tutorial',
    title: 'Quick Tour',
    description: 'Learn the basics of discovering and supporting artists',
    icon: Users,
    component: TutorialWalkthrough,
  },
];

function WelcomeStep() {
  return (
    <div className="text-center space-y-6">
      <div className="w-24 h-24 bg-hero-gradient rounded-full flex items-center justify-center mx-auto">
        <Music className="w-12 h-12 text-white" />
      </div>

      <div className="space-y-4">
        <h2 className="text-3xl font-bold gradient-text">Welcome to TuneSphere</h2>
        <p className="text-xl text-text-secondary max-w-md mx-auto">
          Discover and Connect: Your Community-Driven Music Ecosystem.
        </p>
        <p className="text-lg text-text-secondary max-w-lg mx-auto">
          A platform for music enthusiasts and creators, leveraging dynamic pricing,
          competitor benchmarking, and social interaction to enhance discovery and engagement.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
        <Card className="p-4 text-center">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Music className="w-5 h-5 text-primary" />
          </div>
          <h3 className="font-semibold text-sm">Discover Music</h3>
          <p className="text-xs text-text-secondary mt-1">
            Personalized recommendations tailored to your taste
          </p>
        </Card>

        <Card className="p-4 text-center">
          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Users className="w-5 h-5 text-accent" />
          </div>
          <h3 className="font-semibold text-sm">Connect with Artists</h3>
          <p className="text-xs text-text-secondary mt-1">
            Direct interaction and exclusive content access
          </p>
        </Card>

        <Card className="p-4 text-center">
          <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Zap className="w-5 h-5 text-green-500" />
          </div>
          <h3 className="font-semibold text-sm">Support Creators</h3>
          <p className="text-xs text-text-secondary mt-1">
            Tip artists directly and own exclusive content
          </p>
        </Card>
      </div>
    </div>
  );
}

export function OnboardingFlow() {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const { context } = useMiniKit();
  const router = useRouter();

  const currentStepData = steps[currentStep];
  const CurrentComponent = currentStepData.component;

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCompletedSteps(prev => new Set([...prev, currentStep]));
      setCurrentStep(prev => prev + 1);
    } else {
      // Complete onboarding
      localStorage.setItem('tunesphere_onboarded', 'true');
      router.push('/');
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSkip = () => {
    localStorage.setItem('tunesphere_onboarded', 'true');
    router.push('/');
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: // Welcome
        return true;
      case 1: // Wallet
        return !!context?.user;
      case 2: // Preferences
        return true; // Preferences are optional
      case 3: // Tutorial
        return true;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    index <= currentStep
                      ? 'bg-primary text-white'
                      : 'bg-gray-200 text-gray-400'
                  }`}
                >
                  {completedSteps.has(index) ? '✓' : index + 1}
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`w-12 h-0.5 mx-2 ${
                      index < currentStep ? 'bg-primary' : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="text-center">
            <h1 className="text-2xl font-bold gradient-text mb-2">
              {currentStepData.title}
            </h1>
            <p className="text-text-secondary">
              {currentStepData.description}
            </p>
          </div>
        </div>

        {/* Step Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="p-8 min-h-[400px] flex items-center justify-center">
              <CurrentComponent />
            </Card>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          <div>
            {currentStep > 0 && (
              <Button variant="secondary" onClick={handlePrevious}>
                <ChevronLeft className="w-4 h-4" />
                Previous
              </Button>
            )}
          </div>

          <div className="flex gap-3">
            {currentStep > 0 && (
              <Button variant="secondary" onClick={handleSkip}>
                Skip for now
              </Button>
            )}

            <Button
              onClick={handleNext}
              disabled={!canProceed()}
              className="min-w-[120px]"
            >
              {currentStep === steps.length - 1 ? 'Get Started' : 'Next'}
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

