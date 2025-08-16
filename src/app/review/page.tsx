'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '../store/useStore';
import Card from '../components/Card';

export default function Review() {
  const { providersData, faqsData, setCompletedSteps, completedSteps, setCurrentStep } = useStore();
  const router = useRouter();
  const [isBuilding, setIsBuilding] = useState(false);
  const [progress, setProgress] = useState(0);
  const isMounted = useRef(true);

  useEffect(() => {
    console.log('Review: Setting initial state');
    setCompletedSteps([...completedSteps, 'review']);
    setCurrentStep('review');

    return () => {
      console.log('Review: Cleaning up initial useEffect');
      isMounted.current = false;
    };
  }, []);

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (isBuilding) {
      console.log('Review: Starting progress bar');
      timer = setInterval(() => {
        setProgress((prev) => {
          const newProgress = prev + 10;
          console.log(`Review: Progress updated to ${newProgress}%`);
          if (newProgress >= 100) {
            clearInterval(timer!);
              console.log('Review: Progress complete, navigating to /simulate');
              //setCurrentStep('simulate');
              router.push('/simulate');
            return 100;
          }
          return newProgress;
        });
      }, 1000);
    }
    return () => {
      if (timer) {
        console.log('Review: Cleaning up progress bar timer');
        clearInterval(timer);
      }
      isMounted.current = false;
    };
  }, [isBuilding, setCurrentStep]);

  const handleBuild = () => {
    console.log('Review: Build database clicked');
    setIsBuilding(true);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Review</h1>
      <p className="mb-6">Review your benefit database details.</p>

      <h2 className="text-2xl font-semibold mt-6 mb-4">Providers</h2>
      {providersData.length > 0 ? (
        providersData.map((provider, index) => (
          <Card key={index} title={provider.name}>
            <ul className="ml-4 list-disc">
              {provider.documents.map((doc, docIndex) => (
                <li key={docIndex} className="text-sm">
                  {doc.name}
                </li>
              ))}
            </ul>
          </Card>
        ))
      ) : (
        <Card>
          <p>No providers added.</p>
        </Card>
      )}

      <h2 className="text-2xl font-semibold mt-6 mb-4">FAQs</h2>
      {faqsData.length > 0 ? (
        faqsData.map((faq, index) => (
          <Card key={index} title={`Q: ${faq.question}`}>
            <p>A: {faq.answer}</p>
          </Card>
        ))
      ) : (
        <Card>
          <p>No FAQs added.</p>
        </Card>
      )}

      {isBuilding ? (
        <div className="mt-4">
          <p className="mb-2">Building database...</p>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div
              className="bg-blue-500 h-4 rounded-full transition-all duration-1000 ease-linear"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      ) : (
        <div className="mt-4">
          <button
            onClick={handleBuild}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
            disabled={isBuilding}
          >
            Build database
          </button>
          <p className="text-sm text-gray-500 mt-2">
            (This will be available to simulate and won&apos;t be available to end users yet)
          </p>
        </div>
      )}
    </div>
  );
}