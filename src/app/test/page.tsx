'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '../store/useStore';
import Card from '../components/Card';

export default function Test() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isNavigating, setIsNavigating] = useState(false);
  const { setCompletedSteps, completedSteps, setCurrentStep } = useStore();
  const router = useRouter();

  useEffect(() => {
    setCompletedSteps([...completedSteps, 'test']);
    setCurrentStep('test');
  }, []);

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Test</h1>
      <p className="mb-6">Search to test results from your benefit database.</p>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search..."
        className="border p-2 w-full mb-4"
        disabled={isNavigating}
      />
      {searchTerm.trim() && (
        <Card title="Search Result">
          <p>Found: "{searchTerm}" in benefit database</p>
        </Card>
      )}
      <div className="flex justify-center mt-4">
        <button
          onClick={() => {
            setIsNavigating(true);
            setCurrentStep('publish');
            router.push('/publish');
          }}
          className="bg-blue-500 text-white text-xl px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
          disabled={isNavigating}
        >
          →
        </button>
      </div>
    </div>
  );
}