'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '../store/useStore';
import Card from '../components/Card';

export default function Publish() {
  const router = useRouter();
  const { setCurrentStep, sponsorsData, faqsData, refinementData } = useStore();

  const [isPublishing, setIsPublishing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isPublished, setIsPublished] = useState(false);

  useEffect(() => {
    setCurrentStep('publish');
  }, [setCurrentStep]);

  useEffect(() => {
    if (isPublishing) {
      const duration = 10000; // 10 seconds
      const increment = 100 / (duration / 100); // Increase progress by 1% every 100ms
      let currentProgress = 0;

      const interval = setInterval(() => {
        currentProgress += increment;
        setProgress(Math.min(currentProgress, 100));
        if (currentProgress >= 100) {
          clearInterval(interval);
          setIsPublishing(false);
          setIsPublished(true);
        }
      }, 100);

      return () => clearInterval(interval);
    }
  }, [isPublishing]);

  const handlePublish = () => {
    setIsPublishing(true);
  };

  const handleBack = () => {
    setCurrentStep('test');
    router.push('/test');
  };

  const menuItems = [
    { label: 'Recordkeeper', slug: 'recordkeeper' },
    { label: 'Enrollment Process', slug: 'enrollmentprocess' },
    { label: 'Employee Contributions', slug: 'employeecontributions' },
    { label: 'Employer Contributions', slug: 'employercontributions' },
    { label: 'Loans', slug: 'loans' },
    { label: 'Investment Options', slug: 'investmentoptions' },
    { label: 'In-Service Withdrawals', slug: 'inservicewithdrawals' },
  ];

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4" style={{ fontSize: '1.875rem', fontWeight: '700', marginBottom: '1rem' }}>
        Publish
      </h1>
      <p className="mb-6" style={{ marginBottom: '1.5rem' }}>
        You are ready to make the SmartBenefits library available to your employees.
      </p>
      <div className="mb-6" style={{ marginBottom: '1.5rem' }}>
        <h2 className="text-xl font-bold mb-4" style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1rem' }}>
          Review
        </h2>
        <Card title="Sponsors">
          {sponsorsData.length > 0 ? (
            sponsorsData.map((sponsor, index) => (
              <div key={index} className="mb-4 last:mb-0" style={{ marginBottom: '1rem' }}>
                <p className="text-gray-600 mb-2" style={{ color: '#4B5563', marginBottom: '0.5rem' }}>
                  {sponsor.name}
                </p>
                <p className="text-sm font-bold text-gray-700 mb-1" style={{ fontSize: '0.875rem', fontWeight: '700', color: '#4B5563', marginBottom: '0.25rem' }}>
                  Attached Documents:
                </p>
                <div className="text-sm text-gray-600" style={{ fontSize: '0.875rem', color: '#4B5563' }}>
                  {sponsor.documents.map((doc, docIndex) => (
                    <div key={docIndex} className="flex items-center mb-1" style={{ display: 'flex', alignItems: 'center', marginBottom: '0.25rem' }}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        className="w-5 h-5 mr-2 text-gray-500"
                        style={{ width: '1.25rem', height: '1.25rem', marginRight: '0.5rem', color: '#6B7280' }}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                        />
                      </svg>
                      <span>{doc.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <p className="text-gray-500" style={{ color: '#6B7280' }}>
              No sponsors added.
            </p>
          )}
        </Card>
        <Card title="FAQs">
          {faqsData.length > 0 ? (
            faqsData.map((faq, index) => (
              <div key={index} className="mb-4 last:mb-0" style={{ marginBottom: '1rem' }}>
                <p className="text-gray-600 font-bold" style={{ color: '#4B5563', fontWeight: '700' }}>
                  Question: {faq.question}
                </p>
                <p className="text-gray-600" style={{ color: '#4B5563' }}>
                  Answer: {faq.answer}
                </p>
              </div>
            ))
          ) : (
            <p className="text-gray-500" style={{ color: '#6B7280' }}>
              No FAQs added.
            </p>
          )}
        </Card>
        <Card title="Refinement Data">
          {Object.keys(refinementData).length > 0 ? (
            Object.entries(refinementData).map(([slug, data], index) => (
              <div key={index} className="mb-4 last:mb-0" style={{ marginBottom: '1rem' }}>
                <p className="text-gray-600 font-bold" style={{ color: '#4B5563', fontWeight: '700' }}>
                  {menuItems.find(item => item.slug === slug)?.label || slug}
                </p>
                {Object.entries(data).map(([key, value], dataIndex) => (
                  <p key={dataIndex} className="text-gray-600" style={{ color: '#4B5563' }}>
                    {key}: {value}
                  </p>
                ))}
              </div>
            ))
          ) : (
            <p className="text-gray-500" style={{ color: '#6B7280' }}>
              No refinement data added.
            </p>
          )}
        </Card>
      </div>
      <div className="flex flex-col items-center mt-4" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '1rem' }}>
        <div className="flex justify-center" style={{ display: 'flex', justifyContent: 'center' }}>
          <button
            onClick={handleBack}
            className="border border-blue-600 text-blue-600 text-lg px-4 py-2 rounded bg-white hover:bg-blue-50 mr-2"
            style={{
              border: '1px solid #2563EB',
              color: '#2563EB',
              backgroundColor: '#FFFFFF',
              fontSize: '1.125rem',
              padding: '0.5rem 1rem',
              borderRadius: '0.25rem',
              marginRight: '0.5rem',
              ':hover': { backgroundColor: '#EFF6FF' },
            }}
            disabled={isPublishing}
          >
            Back
          </button>
          <button
            onClick={handlePublish}
            className="bg-blue-600 text-white text-lg px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
            style={{
              backgroundColor: '#2563EB',
              color: '#FFFFFF',
              fontSize: '1.125rem',
              padding: '0.5rem 1rem',
              borderRadius: '0.25rem',
              ':hover': { backgroundColor: '#1D4ED8' },
            }}
            disabled={isPublishing || isPublished}
          >
            Publish
          </button>
        </div>
        {isPublishing && (
          <div className="w-full max-w-md mt-4">
            <div className="text-center mb-2">Publishing SmartBenefits Library...</div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-blue-600 h-4 rounded-full transition-all duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}
        {isPublished && (
          <p className="mt-4 text-lg text-center" style={{ marginTop: '1rem', fontSize: '1.125rem' }}>
            Success! SmartBenefits Library Published.
          </p>
        )}
      </div>
    </div>
  );
}