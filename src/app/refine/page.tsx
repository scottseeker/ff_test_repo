'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '../store/useStore';

export default function Refine() {
  const router = useRouter();
  const { setCompletedSteps, completedSteps, setCurrentStep } = useStore();

  useEffect(() => {
    setCompletedSteps([...completedSteps, 'refine']);
    setCurrentStep('refine');
  }, []);

  const handleNext = () => {
    setCurrentStep('test');
    router.push('/test');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Refinement page</h1>
      <div className="flex justify-center mt-4">
        <button
          onClick={handleNext}
          className="bg-blue-500 text-white text-xl px-4 py-2 rounded hover:bg-blue-600"
        >
          Continue to Testing
        </button>
      </div>
    </div>
  );
}