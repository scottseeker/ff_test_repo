'use client';

import { FieldTemplateProps, WidgetProps } from '@rjsf/utils';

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