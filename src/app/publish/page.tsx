'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '../store/useStore';
import ProgressBar from '../components/ProgressBar';

export default function Publish() {
  const router = useRouter();
  const { setCurrentStep } = useStore();

  const [isPublishing, setIsPublishing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isPublished, setIsPublished] = useState(false);

  useEffect(() => {
    setCurrentStep('publish');
  }, [setCurrentStep]);

  useEffect(() => {
    if (isPublishing) {
      const duration = 10000; // 10 seconds
      const increment = 100 / (duration / 100); // Increase progress by 1% every 100ms
      let currentProgress = 0;

      const interval = setInterval(() => {
        currentProgress += increment;
        setProgress(Math.min(currentProgress, 100));
        if (currentProgress >= 100) {
          clearInterval(interval);
          setIsPublishing(false);
          setIsPublished(true);
        }
      }, 100);

      return () => clearInterval(interval);
    }
  }, [isPublishing]);

  const handlePublish = () => {
    setIsPublishing(true);
  };

  const handleBack = () => {
    setCurrentStep('test');
    router.push('/test');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4" style={{ fontSize: '1.875rem', fontWeight: '700', marginBottom: '1rem' }}>
        Publish
      </h1>
      <p className="mb-6" style={{ marginBottom: '1.5rem' }}>
        You are ready to make the SmartBenefits library available to your employees.
      </p>
      <div className="flex flex-col items-center mt-4" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '1rem' }}>
        <div className="flex justify-center" style={{ display: 'flex', justifyContent: 'center' }}>
          <button
            onClick={handleBack}
            className="border border-blue-600 text-blue-600 text-lg px-4 py-2 rounded bg-white hover:bg-blue-50 mr-2"
            style={{
              border: '1px solid #2563EB',
              color: '#2563EB',
              backgroundColor: '#FFFFFF',
              fontSize: '1.125rem',
              padding: '0.5rem 1rem',
              borderRadius: '0.25rem',
              marginRight: '0.5rem',
              ':hover': { backgroundColor: '#EFF6FF' },
            }}
            disabled={isPublishing}
          >
            Back
          </button>
          <button
            onClick={handlePublish}
            className="bg-blue-600 text-white text-lg px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
            style={{
              backgroundColor: '#2563EB',
              color: '#FFFFFF',
              fontSize: '1.125rem',
              padding: '0.5rem 1rem',
              borderRadius: '0.25rem',
              ':hover': { backgroundColor: '#1D4ED8' },
            }}
            disabled={isPublishing || isPublished}
          >
            Publish
          </button>
        </div>
        {isPublishing && (
          <div className="w-full max-w-md mt-4">
            <div className="text-center mb-2">Publishing SmartBenefits Library...</div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-blue-600 h-4 rounded-full transition-all duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}
        {isPublished && (
          <p className="mt-4 text-lg text-center" style={{ marginTop: '1rem', fontSize: '1.125rem' }}>
            Success! SmartBenefits Library Published.
          </p>
        )}
      </div>
    </div>
  );
}