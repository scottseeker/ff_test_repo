'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '../store/useStore';
import ProgressBar from '../components/ProgressBar';
import Form from '@rjsf/core';
import validator from '@rjsf/validator-ajv8';
import { FieldTemplate, TextWidget, SubmitButton } from '../components/RJSFComponents';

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
  const { setCompletedSteps, completedSteps, setCurrentStep } = useStore();

  const isCompleted = completedSteps.includes('refine');
  const [viewMode, setViewMode] = useState<'form' | 'review' | 'loading'>((isCompleted) ? 'review' : 'form');
  const [progress, setProgress] = useState(0);
  const [selected, setSelected] = useState(menuItems[0].slug);
  const [schema, setSchema] = useState(null);
  const [uiSchema, setUiSchema] = useState(null);

  useEffect(() => {
    setCurrentStep('refine');
  }, [setCurrentStep]);

  useEffect(() => {
    if (viewMode === 'loading') {
      const duration = 10000; // 10 seconds
      const increment = 100 / (duration / 100); // Increase progress by 1% every 100ms
      let currentProgress = 0;

      const interval = setInterval(() => {
        currentProgress += increment;
        setProgress(Math.min(currentProgress, 100));
        if (currentProgress >= 100) {
          clearInterval(interval);
          setViewMode('review');
        }
      }, 100);

      return () => clearInterval(interval);
    }
  }, [viewMode]);

  useEffect(() => {
    async function loadSchemaAndUiSchema() {
      try {
        const schemaModule = await import(`../schemas/${selected}.json`);
        const uiSchemaModule = await import(`../schemas/${selected}-ui.json`);
        setSchema(schemaModule.default);
        setUiSchema(uiSchemaModule.default);
      } catch (error) {
        console.error('Error loading schema or uiSchema:', error);
      }
    }
    loadSchemaAndUiSchema();
  }, [selected]);

  const handleGetStarted = () => {
    setViewMode('loading');
  };

  const handleComplete = () => {
    setCompletedSteps([...completedSteps, 'refine']);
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
        {schema && uiSchema ? (
          <Form
            schema={schema}
            uiSchema={uiSchema}
            validator={validator}
            onSubmit={console.log}
            templates={{ FieldTemplate, ButtonTemplates: { SubmitButton } }}
            widgets={{ text: TextWidget }}
          />
        ) : (
          <p>Loading form...</p>
        )}
        <div className="flex justify-center mt-4" style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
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
            Continue to Testing
          </button>
        </div>
      </div>
    </div>
  );

  const progressSteps = [
    { label: '1. Get Started', isCompleted: viewMode === 'loading' || viewMode === 'review' || isCompleted },
    { label: '2. Refine', isCompleted: isCompleted },
  ];

  const activeStepIndex = viewMode === 'form' ? 0 : viewMode === 'loading' ? 0 : 1;

  return (
    <div className="max-w-2xl mx-auto">
      <ProgressBar steps={progressSteps} activeStepIndex={activeStepIndex} />
      {viewMode === 'form' || viewMode === 'loading' ? renderForm() : renderReview()}
    </div>
  );
}