'use client';

import Link from 'next/link';
import { useStore } from '../store/useStore';

const sections = [
  { name: 'Overview', path: '/', key: 'overview' },
  { name: 'Sponsors', path: '/sponsors', key: 'sponsors' },
  { name: 'FAQs', path: '/faqs', key: 'faqs' },
  { name: 'Refine', path: '/refine', key: 'refine' },
  { name: 'Test', path: '/test', key: 'test' },
  { name: 'Publish', path: '/publish', key: 'publish' },
];

export default function Sidebar() {
  const { currentStep, completedSteps } = useStore();

  const getStepIndex = (step: string) => {
    switch (step) {
      case 'overview':
        return 0;
      case 'sponsors':
        return 1;
      case 'faqs':
        return 2;
      case 'refine':
        return 3;
      case 'test':
        return 4;
      case 'publish':
        return 5;
      default:
        return 0;
    }
  };

  return (
    <aside className="w-fit bg-gray-100 p-4 h-screen" style={{ width: 'fit-content', backgroundColor: '#F3F4F6', padding: '1rem', height: '100vh' }}>
      <h2 className="text-xl font-bold mb-4" style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1rem' }}>
        Sections
      </h2>
      <ul>
        {sections.map((section, index) => (
          <li key={section.key} className="flex items-center mb-2" style={{ display: 'flex', alignItems: 'center', marginBottom: '0.5rem' }}>
            <Link
              href={section.path}
              className={`block py-2 px-4 rounded ${
                index > getStepIndex(currentStep)
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-blue-500 hover:bg-gray-200'
              }`}
              style={{
                display: 'block',
                padding: '0.5rem 1rem',
                borderRadius: '0.25rem',
                color: index > getStepIndex(currentStep) ? '#9CA3AF' : '#3B82F6',
                cursor: index > getStepIndex(currentStep) ? 'not-allowed' : 'pointer',
              }}
              onClick={(e) => {
                if (index > getStepIndex(currentStep)) {
                  e.preventDefault();
                }
              }}
            >
              {section.name}
            </Link>
            {completedSteps.includes(section.key) && (
              <span className="ml-2 text-green-500" style={{ marginLeft: '0.5rem', color: '#10B981' }}>
                ✔
              </span>
            )}
          </li>
        ))}
      </ul>
    </aside>
  );
}