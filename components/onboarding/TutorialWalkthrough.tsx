'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Music,
  Heart,
  MessageCircle,
  TrendingUp,
  Play,
  User,
  Search,
  Zap
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const tutorialSteps = [
  {
    title: 'Discover Music',
    description: 'Browse personalized recommendations and trending songs in your feed',
    icon: Music,
    highlight: 'music-feed'
  },
  {
    title: 'Like & Save',
    description: 'Heart your favorite songs to build your personal collection',
    icon: Heart,
    highlight: 'like-button'
  },
  {
    title: 'Support Artists',
    description: 'Tip your favorite artists directly with crypto to show appreciation',
    icon: Zap,
    highlight: 'tip-button'
  },
  {
    title: 'Connect & Follow',
    description: 'Follow artists to get updates on new releases and exclusive content',
    icon: User,
    highlight: 'follow-button'
  },
  {
    title: 'Search & Explore',
    description: 'Find specific songs, artists, or genres using the search feature',
    icon: Search,
    highlight: 'search-bar'
  },
  {
    title: 'Join the Community',
    description: 'Engage with artists through Q&A sessions and direct messaging',
    icon: MessageCircle,
    highlight: 'community-hub'
  }
];

export function TutorialWalkthrough() {
  const [currentTutorialStep, setCurrentTutorialStep] = useState(0);

  const nextStep = () => {
    if (currentTutorialStep < tutorialSteps.length - 1) {
      setCurrentTutorialStep(prev => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentTutorialStep > 0) {
      setCurrentTutorialStep(prev => prev - 1);
    }
  };

  const currentStep = tutorialSteps[currentTutorialStep];

  return (
    <div className="space-y-6">
      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-2">
        <motion.div
          className="bg-primary h-2 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${((currentTutorialStep + 1) / tutorialSteps.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Step Counter */}
      <div className="text-center text-sm text-text-secondary">
        {currentTutorialStep + 1} of {tutorialSteps.length}
      </div>

      {/* Tutorial Content */}
      <motion.div
        key={currentTutorialStep}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        className="text-center space-y-6"
      >
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
          <currentStep.icon className="w-8 h-8 text-primary" />
        </div>

        <div className="space-y-3">
          <h3 className="text-xl font-semibold text-text-primary">
            {currentStep.title}
          </h3>
          <p className="text-text-secondary max-w-md mx-auto">
            {currentStep.description}
          </p>
        </div>

        {/* Feature Preview */}
        <Card className="p-6 max-w-md mx-auto">
          <div className="space-y-4">
            {currentStep.highlight === 'music-feed' && (
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Play className="w-5 h-5 text-primary" />
                  <div className="text-left">
                    <div className="font-medium text-sm">Stellar Journey</div>
                    <div className="text-xs text-text-secondary">Cosmic Vibes</div>
                  </div>
                  <Heart className="w-4 h-4 text-gray-400 ml-auto" />
                </div>
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <Play className="w-5 h-5 text-primary" />
                  <div className="text-left">
                    <div className="font-medium text-sm">Midnight Pulse</div>
                    <div className="text-xs text-text-secondary">Neon Dreams</div>
                  </div>
                  <Heart className="w-4 h-4 text-gray-400 ml-auto" />
                </div>
              </div>
            )}

            {currentStep.highlight === 'like-button' && (
              <div className="text-center space-y-2">
                <Heart className="w-8 h-8 text-red-500 mx-auto" />
                <p className="text-sm">Tap the heart to save songs you love</p>
              </div>
            )}

            {currentStep.highlight === 'tip-button' && (
              <div className="text-center space-y-2">
                <div className="inline-flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg">
                  <Zap className="w-4 h-4" />
                  <span className="text-sm font-medium">Tip Artist</span>
                </div>
                <p className="text-sm">Support creators with crypto tips</p>
              </div>
            )}

            {currentStep.highlight === 'follow-button' && (
              <div className="text-center space-y-2">
                <Button variant="primary" size="sm">
                  <User className="w-4 h-4 mr-1" />
                  Follow
                </Button>
                <p className="text-sm">Get updates from your favorite artists</p>
              </div>
            )}

            {currentStep.highlight === 'search-bar' && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                  <Search className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-text-secondary">Search songs, artists...</span>
                </div>
                <p className="text-sm">Find exactly what you're looking for</p>
              </div>
            )}

            {currentStep.highlight === 'community-hub' && (
              <div className="text-center space-y-2">
                <MessageCircle className="w-8 h-8 text-primary mx-auto" />
                <p className="text-sm">Connect directly with artists and fans</p>
              </div>
            )}
          </div>
        </Card>
      </motion.div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="secondary"
          onClick={prevStep}
          disabled={currentTutorialStep === 0}
        >
          Previous
        </Button>

        <div className="flex gap-2">
          {tutorialSteps.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full ${
                index === currentTutorialStep ? 'bg-primary' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>

        <Button
          onClick={nextStep}
          disabled={currentTutorialStep === tutorialSteps.length - 1}
        >
          {currentTutorialStep === tutorialSteps.length - 1 ? 'Finish' : 'Next'}
        </Button>
      </div>

      {/* Skip Option */}
      <div className="text-center">
        <button className="text-sm text-text-secondary hover:text-primary underline">
          Skip tutorial
        </button>
      </div>
    </div>
  );
}

