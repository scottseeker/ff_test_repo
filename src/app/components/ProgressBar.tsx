'use client';

import { useEffect, useState } from 'react';

interface ProgressBarProps {
  steps: { label: string; isCompleted: boolean }[];
  activeStepIndex: number;
}

export default function ProgressBar({ steps, activeStepIndex }: ProgressBarProps) {
  const [progressWidth, setProgressWidth] = useState(0);

  useEffect(() => {
    const totalSteps = steps.length;
    const width = ((activeStepIndex + 1) / totalSteps) * 100;
    setProgressWidth(width);
  }, [activeStepIndex, steps.length]);

  return (
    <div className="mb-8" style={{ marginBottom: '2rem' }}>
      <div className="flex justify-between mb-2" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
        {steps.map((step, index) => (
          <div key={index} className="flex items-center">
            <span
              className={`text-sm font-medium ${
                index <= activeStepIndex ? 'text-gray-900' : 'text-gray-500'
              }`}
              style={{
                fontSize: '0.875rem',
                fontWeight: '500',
                color: index <= activeStepIndex ? '#111827' : '#6B7280',
              }}
            >
              {step.label}
            </span>
            {step.isCompleted && (
              <span
                className="ml-2 text-green-500"
                style={{ marginLeft: '0.5rem', color: '#10B981', backgroundColor: 'transparent' }}
              >
                ✔
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5" style={{ width: '100%', backgroundColor: '#E5E7EB', borderRadius: '9999px', height: '0.625rem' }}>
        <div
          className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
          style={{
            backgroundColor: '#2563EB',
            height: '0.625rem',
            borderRadius: '9999px',
            width: `${progressWidth}%`,
            transition: 'width 0.3s',
          }}
        ></div>
      </div>
    </div>
  );
}