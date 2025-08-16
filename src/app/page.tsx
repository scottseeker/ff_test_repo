'use client';

import { useRouter } from 'next/navigation';
import { useStore } from './store/useStore';
import Card from './components/Card';

export default function Overview() {
  const router = useRouter();
  const { setCurrentStep, completedSteps } = useStore();

  const steps = [
    { name: 'Sponsors', key: 'sponsors' },
    { name: 'FAQs', key: 'faqs' },
    { name: 'Test', key: 'test' },
    { name: 'Publish', key: 'publish' },
  ];

  const handleNext = () => {
    setCurrentStep('sponsors');
    router.push('/sponsors');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Overview</h1>
      <p className="mb-6">Let&apos;s get started building your benefit database</p>
      <Card title="Progress Checklist">
        <ul className="space-y-2">
          {steps.map((step) => (
            <li key={step.key} className="flex items-center">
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
            </li>
          ))}
        </ul>
      </Card>
      <div className="flex justify-center mt-4">
        <button
          onClick={handleNext}
          className="bg-blue-500 text-white text-xl px-4 py-2 rounded hover:bg-blue-600"
        >
          →
        </button>
      </div>
    </div>
  );
}