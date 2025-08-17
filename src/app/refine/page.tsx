'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '../store/useStore';
import ProgressBar from '../components/ProgressBar';

export default function Refine() {
  const router = useRouter();
  const { setCompletedSteps, completedSteps, setCurrentStep } = useStore();

  const isCompleted = completedSteps.includes('refine');
  const [viewMode, setViewMode] = useState<'form' | 'review' | 'loading'>((isCompleted) ? 'review' : 'form');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setCurrentStep('refine');
  }, [setCurrentStep]);

  useEffect(() => {
    if (viewMode === 'loading') {
      const duration = 10000; // 10 seconds
      const increment = 100 / (duration / 100); // Increase progress by 1% every 100ms
      let currentProgress = 0;

      const interval = setInterval(() => {
        currentProgress += increment;
        setProgress(Math.min(currentProgress, 100));
        if (currentProgress >= 100) {
          clearInterval(interval);
          setViewMode('review');
        }
      }, 100);

      return () => clearInterval(interval);
    }
  }, [viewMode]);

  const handleGetStarted = () => {
    setViewMode('loading');
  };

  const handleComplete = () => {
    setCompletedSteps([...completedSteps, 'refine']);
    setCurrentStep('test');
    router.push('/test');
  };

  const renderForm = () => (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4" style={{ fontSize: '1.875rem', fontWeight: '700', marginBottom: '1rem' }}>
        Refine your Data
      </h1>
      <p className="mb-6" style={{ marginBottom: '1.5rem' }}>
        Let&apos;s get started building our library of benefits information based on what you&apos;ve provided. Afterwards, we&apos;ll recommend some additional information to provide for your employees.
      </p>
      <div className="flex justify-center mt-4" style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
        {viewMode === 'loading' ? (
          <div className="w-full max-w-md">
            <div className="text-center mb-2">Building dataset...</div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-blue-600 h-4 rounded-full transition-all duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        ) : (
          <button
            onClick={handleGetStarted}
            className="bg-blue-600 text-white text-lg px-4 py-2 rounded hover:bg-blue-700"
            style={{
              backgroundColor: '#2563EB',
              color: '#FFFFFF',
              fontSize: '1.125rem',
              padding: '0.5rem 1rem',
              borderRadius: '0.25rem',
              ':hover': { backgroundColor: '#1D4ED8' },
            }}
          >
            Get Started
          </button>
        )}
      </div>
    </div>
  );

  const renderReview = () => (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4" style={{ fontSize: '1.875rem', fontWeight: '700', marginBottom: '1rem' }}>
        Refine
      </h1>
      <p className="text-gray-500 mb-6" style={{ color: '#6B7280', marginBottom: '1.5rem' }}>
        [placeholder]
      </p>
      <div className="flex justify-center mt-4" style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
        <button
          onClick={handleComplete}
          className="bg-blue-600 text-white text-lg px-4 py-2 rounded hover:bg-blue-700"
          style={{
            backgroundColor: '#2563EB',
            color: '#FFFFFF',
            fontSize: '1.125rem',
            padding: '0.5rem 1rem',
            borderRadius: '0.25rem',
            ':hover': { backgroundColor: '#1D4ED8' },
          }}
        >
          Continue to Testing
        </button>
      </div>
    </div>
  );

  const progressSteps = [
    { label: '1. Get Started', isCompleted: viewMode === 'review' || isCompleted },
    { label: '2. Refine', isCompleted: isCompleted },
  ];

  const activeStepIndex = viewMode === 'form' ? 0 : 1;

  return (
    <div className="max-w-2xl mx-auto">
      <ProgressBar steps={progressSteps} activeStepIndex={activeStepIndex} />
      {viewMode === 'form' || viewMode === 'loading' ? renderForm() : renderReview()}
    </div>
  );
}