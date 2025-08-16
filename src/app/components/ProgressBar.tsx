'use client';

interface ProgressBarStep {
  label: string;
  isCompleted: boolean;
}

interface ProgressBarProps {
  steps: ProgressBarStep[];
}

export default function ProgressBar({ steps }: ProgressBarProps) {
  return (
    <div className="flex justify-between gap-2 mb-6">
      {steps.map((step, index) => (
        <div
          key={step.label}
          className={`flex-1 text-center py-1 text-sm ${
            index === 0 ? 'rounded-l-lg' : index === steps.length - 1 ? 'rounded-r-lg' : ''
          } ${step.isCompleted ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'}`}
        >
          {step.label}
        </div>
      ))}
    </div>
  );
}