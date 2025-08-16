'use client';

import Link from 'next/link';
import { useStore } from '../store/useStore';

const sections = [
  { name: 'Overview', path: '/', key: 'overview' },
  { name: 'Sponsors', path: '/sponsors', key: 'sponsors' },
  { name: 'FAQs', path: '/faqs', key: 'faqs' },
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
      case 'test':
        return 3;
      case 'publish':
        return 4;
      default:
        return 0;
    }
  };

  return (
    <aside className="w-64 bg-gray-100 p-4">
      <h2 className="text-xl font-bold mb-4">Sections</h2>
      <ul>
        {sections.map((section, index) => (
          <li key={section.key} className="flex items-center">
            <Link
              href={section.path}
              className={`block py-2 px-4 rounded ${
                index > getStepIndex(currentStep)
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-blue-500 hover:bg-gray-200'
              }`}
              onClick={(e) => {
                if (index > getStepIndex(currentStep)) {
                  e.preventDefault();
                }
              }}
            >
              {section.name}
            </Link>
            {completedSteps.includes(section.key) && (
              <span className="ml-2 text-green-500">✔</span>
            )}
          </li>
        ))}
      </ul>
    </aside>
  );
}