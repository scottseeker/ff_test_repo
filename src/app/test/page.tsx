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
      <h1 className="text-3xl font-bold mb-4" style={{ fontSize: '1.875rem', fontWeight: '700', marginBottom: '1rem' }}>
        Test
      </h1>
      <p className="mb-6" style={{ marginBottom: '1.5rem' }}>
        Search to test results from your benefit database.
      </p>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search..."
        className="border p-2 w-full mb-4"
        style={{ border: '1px solid #D1D5DB', padding: '0.5rem', width: '100%', marginBottom: '1rem' }}
        disabled={isNavigating}
      />
      {searchTerm.trim() && (
        <Card title="Search Result">
          <p className="text-gray-600" style={{ color: '#4B5563' }}>
            Found: "{searchTerm}" in benefit database
          </p>
        </Card>
      )}
      <div className="flex justify-center mt-4" style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
        <button
          onClick={() => {
            setIsNavigating(true);
            setCurrentStep('publish');
            router.push('/publish');
          }}
          className="bg-blue-600 text-white text-lg px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          style={{
            backgroundColor: '#2563EB',
            color: '#FFFFFF',
            fontSize: '1.125rem',
            padding: '0.5rem 1rem',
            borderRadius: '0.25rem',
            opacity: isNavigating ? 0.5 : 1,
          }}
        >
          Continue
        </button>
      </div>
    </div>
  );
}