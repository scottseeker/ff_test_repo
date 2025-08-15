'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '../store/useStore';

export default function Review() {
  const { providersData, faqsData, setCompletedSteps, completedSteps, setCurrentStep } = useStore();
  const router = useRouter();

  useEffect(() => {
    setCompletedSteps([...completedSteps, 'review']);
    setCurrentStep('review');
  }, []);

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Review</h1>
      <p className="mb-6">Review your benefit database details.</p>

      <h2 className="text-2xl font-semibold mt-6 mb-4">Providers</h2>
      {providersData.length > 0 ? (
        <ul className="space-y-4">
          {providersData.map((provider, index) => (
            <li key={index}>
              <div className="font-medium">{provider.name}</div>
              <ul className="ml-4 list-disc">
                {provider.documents.map((doc, docIndex) => (
                  <li key={docIndex} className="text-sm text-gray-600">
                    {doc.name}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No providers added.</p>
      )}

      <h2 className="text-2xl font-semibold mt-6 mb-4">FAQs</h2>
      {faqsData.length > 0 ? (
        <ul className="space-y-4">
          {faqsData.map((faq, index) => (
            <li key={index}>
              <p className="font-medium">Q: {faq.question}</p>
              <p className="text-gray-600">A: {faq.answer}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No FAQs added.</p>
      )}
      <button
        onClick={() => {
          setCurrentStep('simulate');
          router.push('/simulate');
        }}
        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Next
      </button>
    </div>
  );
}