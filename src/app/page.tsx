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
        'Add Frequently Asked Questions. ',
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
      <h1 className="text-3xl font-bold mb-4">Build a library of benefits information for your employees</h1>
      <p className="mb-6">We will walk you through the uploading, testing, and publishing the necessary data so that your employees can have the benefits information they need quickly.</p>
      <div className="flex flex-row gap-4 mb-6">
        {steps.map((step) => (
          <Card
            key={step.key}
            title={
              <div className="flex items-center">
                <span
                  className={`w-5 h-5 mr-2 flex items-center justify-center rounded-full ${
                    completedSteps.includes(step.key)
                      ? 'bg-green-500 text-white'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {completedSteps.includes(step.key) ? '✔' : '○'}
                </span>
                <span>{step.name}</span>
              </div>
            }
            className="flex-1 min-w-[150px]"
          >
            <p className="text-sm text-gray-600">{step.description}</p>
          </Card>
        ))}
      </div>
      <div className="flex justify-center mt-4">
        <button
          onClick={handleNext}
          className="bg-blue-500 text-white text-xl px-4 py-2 rounded hover:bg-blue-600"
        >
          Get Started
        </button>
      </div>
    </div>
  );
}