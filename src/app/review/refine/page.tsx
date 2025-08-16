'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '../../store/useStore';

export default function Refine() {
  const router = useRouter();
  const { setCompletedSteps, completedSteps, setCurrentStep } = useStore();

  useEffect(() => {
    setCompletedSteps([...completedSteps, 'refine']);
    setCurrentStep('refine');
  }, []);

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Refine</h1>
      <p className="mb-6">Placeholder for refining your benefit database.</p>
      <button
        onClick={() => {
          setCurrentStep('simulate');
          router.push('/simulate');
        }}
        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Continue
      </button>
    </div>
  );
}