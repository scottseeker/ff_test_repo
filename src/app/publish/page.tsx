'use client';

import { useEffect } from 'react';
import { useStore } from '../store/useStore';
import Card from '../components/Card';

export default function Publish() {
  const { sponsorsData, faqsData, setCompletedSteps, completedSteps, setCurrentStep } = useStore();

  useEffect(() => {
    setCompletedSteps([...completedSteps, 'publish']);
    setCurrentStep('publish');
  }, []);

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Publish</h1>
      <p className="mb-6">Review your benefit database before publishing.</p>

      <h2 className="text-2xl font-semibold mt-6 mb-4">Sponsors</h2>
      {sponsorsData.length > 0 ? (
        sponsorsData.map((sponsor, index) => (
          <Card key={index} title="Plan Sponsor Name">
            <p className="text-gray-600 mb-2">{sponsor.name}</p>
            <p className="text-sm font-medium text-gray-700 mb-1">Attached Documents:</p>
            <ul className="ml-4 list-disc text-sm text-gray-600">
              {sponsor.documents.map((doc, docIndex) => (
                <li key={docIndex}>{doc.name}</li>
              ))}
            </ul>
          </Card>
        ))
      ) : (
        <Card>
          <p>No sponsors added.</p>
        </Card>
      )}

      <h2 className="text-2xl font-semibold mt-6 mb-4">FAQs</h2>
      {faqsData.length > 0 ? (
        faqsData.map((faq, index) => (
          <Card key={index} title={`Question: ${faq.question}`}>
            <p>Answer: ${faq.answer}</p>
          </Card>
        ))
      ) : (
        <Card>
          <p>No FAQs added.</p>
        </Card>
      )}
      <div className="flex justify-center mt-4">
        <button
          onClick={() => alert('Database published successfully!')}
          className="bg-green-500 text-white text-xl px-4 py-2 rounded hover:bg-green-600"
        >
          →
        </button>
      </div>
    </div>
  );
}