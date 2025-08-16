'use client';

import Link from 'next/link';
import { useStore } from '../store/useStore';

const sections = [
  { name: 'Overview', path: '/', key: 'overview' },
  { name: 'Providers', path: '/providers', key: 'providers' },
  { name: 'FAQs', path: '/faqs', key: 'faqs' },
  {
    name: 'Review',
    path: '/review/verify',
    key: 'review',
    subItems: [
      { name: 'Verify', path: '/review/verify', key: 'verify' },
      { name: 'Refine', path: '/review/refine', key: 'refine' },
    ],
  },
  { name: 'Simulate', path: '/simulate', key: 'simulate' },
  { name: 'Publish', path: '/publish', key: 'publish' },
];

export default function Sidebar() {
  const { currentStep, completedSteps } = useStore();

  const getStepIndex = (step: string) => {
    switch (step) {
      case 'overview':
        return 0;
      case 'providers':
        return 1;
      case 'faqs':
        return 2;
      case 'verify':
        return 3;
      case 'refine':
        return 4;
      case 'simulate':
        return 5;
      case 'publish':
        return 6;
      default:
        return 0;
    }
  };

  return (
    <aside className="w-64 bg-gray-100 p-4">
      <h2 className="text-xl font-bold mb-4">Sections</h2>
      <ul>
        {sections.map((section, index) => (
          <li key={section.key} className="mb-2">
            <div className="flex items-center">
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
            </div>
            {section.subItems && (
              <ul className="ml-4 mt-1">
                {section.subItems.map((subItem) => (
                  <li key={subItem.key} className="flex items-center">
                    <Link
                      href={subItem.path}
                      className={`block py-1 px-4 rounded ${
                        getStepIndex(subItem.key) > getStepIndex(currentStep)
                          ? 'text-gray-400 cursor-not-allowed'
                          : 'text-blue-500 hover:bg-gray-200'
                      }`}
                      onClick={(e) => {
                        if (getStepIndex(subItem.key) > getStepIndex(currentStep)) {
                          e.preventDefault();
                        }
                      }}
                    >
                      {subItem.name}
                    </Link>
                    {completedSteps.includes(subItem.key) && (
                      <span className="ml-2 text-green-500">✔</span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </aside>
  );
}