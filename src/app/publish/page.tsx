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
      <h1 className="text-3xl font-bold mb-4" style={{ fontSize: '1.875rem', fontWeight: '700', marginBottom: '1rem' }}>
        Publish
      </h1>
      <p className="mb-6" style={{ marginBottom: '1.5rem' }}>
        Review your benefit database before publishing.
      </p>

      <h2 className="text-2xl font-semibold mt-6 mb-4" style={{ fontSize: '1.5rem', fontWeight: '600', marginTop: '1.5rem', marginBottom: '1rem' }}>
        Sponsors
      </h2>
      {sponsorsData.length > 0 ? (
        sponsorsData.map((sponsor, index) => (
          <Card key={index} title="Plan Sponsor Name">
            <p className="text-gray-600 mb-2" style={{ color: '#4B5563', marginBottom: '0.5rem' }}>
              {sponsor.name}
            </p>
            <p className="text-sm font-bold text-gray-700 mb-1" style={{ fontSize: '0.875rem', fontWeight: '700', color: '#4B5563', marginBottom: '0.25rem' }}>
              Attached Documents:
            </p>
            <ul className="ml-4 list-disc text-sm text-gray-600" style={{ marginLeft: '1rem', listStyleType: 'disc', fontSize: '0.875rem', color: '#4B5563' }}>
              {sponsor.documents.map((doc, docIndex) => (
                <li key={docIndex}>{doc.name}</li>
              ))}
            </ul>
          </Card>
        ))
      ) : (
        <Card>
          <p className="text-gray-500" style={{ color: '#6B7280' }}>
            No sponsors added.
          </p>
        </Card>
      )}

      <h2 className="text-2xl font-semibold mt-6 mb-4" style={{ fontSize: '1.5rem', fontWeight: '600', marginTop: '1.5rem', marginBottom: '1rem' }}>
        FAQs
      </h2>
      {faqsData.length > 0 ? (
        faqsData.map((faq, index) => (
          <Card key={index} title={`Question: ${faq.question}`}>
            <p className="text-gray-600" style={{ color: '#4B5563' }}>
              Answer: {faq.answer}
            </p>
          </Card>
        ))
      ) : (
        <Card>
          <p className="text-gray-500" style={{ color: '#6B7280' }}>
            No FAQs added.
          </p>
        </Card>
      )}
      <div className="flex justify-center mt-4" style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
        <button
          onClick={() => alert('Database published successfully!')}
          className="bg-blue-600 text-white text-lg px-4 py-2 rounded hover:bg-blue-700"
          style={{
            backgroundColor: '#2563EB',
            color: '#FFFFFF',
            fontSize: '1.125rem',
            padding: '0.5rem 1rem',
            borderRadius: '0.25rem',
            ':hover': { backgroundColor: '#1D4ED8' },
          }}
        >
          →
        </button>
      </div>
    </div>
  );
}