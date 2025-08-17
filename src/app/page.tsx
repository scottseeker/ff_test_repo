'use client';

import { useRouter } from 'next/navigation';
import { useStore } from './store/useStore';
import Card from './components/Card';

export default function Overview() {
  const router = useRouter();
  const { setCurrentStep, completedSteps } = useStore();

  const steps = [
    {
      name: 'Sponsors',
      key: 'sponsors',
      description: 'Add plan sponsor policy documents',
    },
    {
      name: 'FAQs',
      key: 'faqs',
      description:
        'Add Frequently Asked Questions. We will then use the provided data to prompt a few more Frequently Asked Question responses if the data does not already exist',
    },
    {
      name: 'Refine',
      key: 'refine',
      description: 'Refine the data to ensure accuracy and completeness',
    },
    {
      name: 'Test',
      key: 'test',
      description: 'Simulate the employee search experience using data uploaded in previous steps.',
    },
    {
      name: 'Publish',
      key: 'publish',
      description: 'Final review and publish of data for employees',
    },
  ];

  const handleNext = () => {
    setCurrentStep('sponsors');
    router.push('/sponsors');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4" style={{ fontSize: '1.875rem', fontWeight: '700', marginBottom: '1rem' }}>
        Build a library of benefits information for your employees
      </h1>
      <p className="mb-6" style={{ marginBottom: '1.5rem' }}>
        We will walk you through the uploading, testing, and publishing the necessary data so that your employees can have the benefits information they need quickly.
      </p>
      <div className="flex flex-row gap-4 mb-6" style={{ display: 'flex', flexDirection: 'row', gap: '1rem', marginBottom: '1.5rem' }}>
        {steps.map((step) => (
          <Card
            key={step.key}
            title={
              <div className="flex items-center" style={{ display: 'flex', alignItems: 'center' }}>
                <span
                  className={`w-5 h-5 mr-2 flex items-center justify-center rounded-full ${
                    completedSteps.includes(step.key)
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                  style={{
                    width: '1.25rem',
                    height: '1.25rem',
                    marginRight: '0.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '9999px',
                    backgroundColor: completedSteps.includes(step.key) ? '#10B981' : '#E5E7EB',
                    color: completedSteps.includes(step.key) ? '#FFFFFF' : '#6B7280',
                  }}
                >
                  {completedSteps.includes(step.key) ? '✔' : '○'}
                </span>
                <span>{step.name}</span>
              </div>
            }
            className="flex-1 min-w-[150px]"
            style={{ flex: 1, minWidth: '150px' }}
          >
            <p className="text-sm text-gray-600" style={{ fontSize: '0.875rem', color: '#4B5563' }}>
              {step.description}
            </p>
          </Card>
        ))}
      </div>
      <div className="flex justify-center mt-4" style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
        <button
          onClick={handleNext}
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
      </div>
    </div>
  );
}