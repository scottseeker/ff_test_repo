'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '../store/useStore';
import ProgressBar from '../components/ProgressBar';
import RefineForm from '../components/RefineForm';

const menuItems = [
  { label: 'Recordkeeper', slug: 'recordkeeper' },
  { label: 'Enrollment Process', slug: 'enrollmentprocess' },
  { label: 'Employee Contributions', slug: 'employeecontributions' },
  { label: 'Employer Contributions', slug: 'employercontributions' },
  { label: 'Loans', slug: 'loans' },
  { label: 'Investment Options', slug: 'investmentoptions' },
  { label: 'In-Service Withdrawals', slug: 'inservicewithdrawals' },
];

export default function Refine() {
  const router = useRouter();
  const { setCompletedSteps, completedSteps, setCurrentStep, refinementData } = useStore();

  const isCompleted = completedSteps.includes('refine');
  const hasRefinementData = Object.keys(refinementData).length > 0;
  const [viewMode, setViewMode] = useState<'form' | 'review' | 'loading' | 'completing'>((isCompleted || hasRefinementData) ? 'review' : 'form');
  const [progress, setProgress] = useState(0);
  const [selected, setSelected] = useState(menuItems[0].slug);

  useEffect(() => {
    setCurrentStep('refine');
  }, [setCurrentStep]);

  useEffect(() => {
    if (viewMode === 'loading' || viewMode === 'completing') {
      const duration = 10000; // 10 seconds
      const increment = 100 / (duration / 100); // Increase progress by 1% every 100ms
      let currentProgress = 0;

      const interval = setInterval(() => {
        currentProgress += increment;
        setProgress(Math.min(currentProgress, 100));
        if (currentProgress >= 100) {
          clearInterval(interval);
          if (viewMode === 'loading') {
            setViewMode('review');
          } else if (viewMode === 'completing') {
            setViewMode('completed');
          }
        }
      }, 100);

      return () => clearInterval(interval);
    }
  }, [viewMode]);

  const handleGetStarted = () => {
    setViewMode('loading');
  };

  const handleComplete = () => {
    setCompletedSteps([...completedSteps, 'refine']);
    setViewMode('completing');
  };

  const handleContinue = () => {
    setCurrentStep('test');
    router.push('/test');
  };

  const renderForm = () => (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4" style={{ fontSize: '1.875rem', fontWeight: '700', marginBottom: '1rem' }}>
        Refine your Data
      </h1>
      <p className="mb-6" style={{ marginBottom: '1.5rem' }}>
        Let&apos;s get started building our library of benefits information based on what you&apos;ve provided. Afterwards, we&apos;ll recommend some additional information to provide for your employees.
      </p>
      <div className="flex justify-center mt-4" style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
        {viewMode === 'loading' ? (
          <div className="w-full max-w-md">
            <div className="text-center mb-2">Building dataset...</div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div
                className="bg-blue-600 h-4 rounded-full transition-all duration-100 ease-linear"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        ) : (
          <button
            onClick={handleGetStarted}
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
            Get Started
          </button>
        )}
      </div>
    </div>
  );

  const renderReview = () => (
    <div className="max-w-2xl mx-auto flex" style={{ display: 'flex' }}>
      <nav className="w-48 p-4" style={{ width: '12rem', padding: '1rem' }}>
        <ul>
          {menuItems.map((item) => (
            <li key={item.slug} className="mb-2" style={{ marginBottom: '0.5rem' }}>
              <button
                onClick={() => setSelected(item.slug)}
                className={`w-full text-left py-2 px-4 rounded ${
                  selected === item.slug ? 'bg-blue-600 text-white' : 'text-blue-500 hover:bg-gray-200'
                }`}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '0.5rem 1rem',
                  borderRadius: '0.25rem',
                  backgroundColor: selected === item.slug ? '#2563EB' : 'transparent',
                  color: selected === item.slug ? '#FFFFFF' : '#3B82F6',
                }}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div className="flex-1" style={{ flex: 1 }}>
        <h1 className="text-3xl font-bold mb-4" style={{ fontSize: '1.875rem', fontWeight: '700', marginBottom: '1rem' }}>
          Refine
        </h1>
        <RefineForm slug={selected} />
        <div className="flex justify-center mt-4" style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
          {viewMode === 'completing' ? (
            <div className="w-full max-w-md">
              <div className="text-center mb-2">Please wait while we update your SmartBenefits library</div>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-blue-600 h-4 rounded-full transition-all duration-100 ease-linear"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          ) : viewMode === 'completed' ? (
            <div className="text-center">
              <p className="mb-4 text-lg" style={{ marginBottom: '1rem', fontSize: '1.125rem' }}>
                Refinement Complete!
              </p>
              <button
                onClick={handleContinue}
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
                Continue
              </button>
            </div>
          ) : (
            <button
              onClick={handleComplete}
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
              Complete Refinement
            </button>
          )}
        </div>
      </div>
    </div>
  );

  const progressSteps = [
    { label: '1. Get Started', isCompleted: viewMode === 'loading' || viewMode === 'review' || viewMode === 'completing' || viewMode === 'completed' || isCompleted },
    { label: '2. Refine', isCompleted: isCompleted || viewMode === 'completed' },
  ];

  const activeStepIndex = viewMode === 'form' || viewMode === 'loading' ? 0 : 1;

  return (
    <div className="max-w-2xl mx-auto">
      <ProgressBar steps={progressSteps} activeStepIndex={activeStepIndex} />
      {viewMode === 'form' || viewMode === 'loading' ? renderForm() : renderReview()}
    </div>
  );
}