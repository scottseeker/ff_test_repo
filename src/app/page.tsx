'use client';

import { useRouter } from 'next/navigation';
import { useStore } from './store/useStore';

export default function Welcome() {
  const router = useRouter();
  const { setCurrentStep } = useStore();

  const handleNext = () => {
    setCurrentStep('providers');
    router.push('/providers');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Let&apos;s get started building your benefit database</h1>
      <button
        onClick={handleNext}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Next
      </button>
    </div>
  );
}