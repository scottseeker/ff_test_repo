'use client';

interface ProgressBarStep {
  label: string;
  isCompleted: boolean;
}

interface ProgressBarProps {
  steps: ProgressBarStep[];
  activeStepIndex: number;
}

export default function ProgressBar({ steps, activeStepIndex }: ProgressBarProps) {
  return (
    <div className="flex justify-between gap-2 mb-6">
      {steps.map((step, index) => (
        <div
          key={step.label}
          className={`flex-1 text-center py-1 text-sm ${
            index === 0 ? 'rounded-l-lg' : index === steps.length - 1 ? 'rounded-r-lg' : ''
          } ${step.isCompleted ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'} ${
            index === activeStepIndex ? 'border-2 border-blue-500' : 'border-2 border-transparent'
          }`}
        >
          {step.label}
        </div>
      ))}
    </div>
  );
}