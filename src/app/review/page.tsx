'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '../store/useStore';
import Card from '../components/Card';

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