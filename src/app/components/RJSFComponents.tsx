'use client';

import { FieldTemplateProps, WidgetProps, SubmitButtonProps } from '@rjsf/utils';

export const FieldTemplate = ({ id, label, required, children, schema }: FieldTemplateProps) => {
  const isRequired = required && schema.type !== 'object' && schema.type !== 'array';
  return (
    <div className="mb-4" style={{ marginBottom: '1rem' }}>
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-bold text-gray-700 mb-1"
          style={{
            display: 'block',
            fontSize: '0.875rem',
            fontWeight: '700',
            color: '#4B5563',
            marginBottom: '0.25rem',
          }}
        >
          {label}
          {isRequired && <span className="text-red-500"> *</span>}
        </label>
      )}
      {children}
    </div>
  );
};

export const TextWidget = ({ id, value, onChange, placeholder, disabled }: WidgetProps) => (
  <input
    id={id}
    type="text"
    value={value || ''}
    onChange={(e) => onChange(e.target.value)}
    placeholder={placeholder}
    className="border p-2 w-full rounded"
    style={{
      border: '1px solid #D1D5DB',
      padding: '0.5rem',
      width: '100%',
      borderRadius: '0.25rem',
    }}
    disabled={disabled}
  />
);

export const SubmitButton = ({ uiSchema }: SubmitButtonProps) => (
  <button
    type="submit"
    className="bg-blue-600 text-white text-lg px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
    style={{
      backgroundColor: '#2563EB',
      color: '#FFFFFF',
      fontSize: '1.125rem',
      padding: '0.5rem 1rem',
      borderRadius: '0.25rem',
    }}
    disabled={uiSchema?.['ui:disabled']}
  >
    Submit
  </button>
);