'use client';

import { useState, useEffect } from 'react';
import Form from '@rjsf/core';
import validator from '@rjsf/validator-ajv8';
import { FieldTemplate, TextWidget, SubmitButton } from '../components/RJSFComponents';
import { useStore } from '../store/useStore';

interface RefineFormProps {
  slug: string;
}

export default function RefineForm({ slug }: RefineFormProps) {
  const { refinementData, setRefinementData, refineFormModes, setRefineFormMode } = useStore();
  const [schema, setSchema] = useState(null);
  const [uiSchema, setUiSchema] = useState(null);

  useEffect(() => {
    async function loadSchemaAndUiSchema() {
      try {
        const schemaModule = await import(`../schemas/${slug}.json`);
        const uiSchemaModule = await import(`../schemas/${slug}-ui.json`);
        setSchema(schemaModule.default);
        setUiSchema(uiSchemaModule.default);
      } catch (error) {
        console.error('Error loading schema or uiSchema:', error);
      }
    }
    loadSchemaAndUiSchema();
  }, [slug]);

  useEffect(() => {
    // Initialize edit mode to true if no data exists for the slug
    if (refineFormModes[slug] === undefined && !refinementData[slug]) {
      setRefineFormMode(slug, true);
    }
  }, [slug, refinementData, refineFormModes, setRefineFormMode]);

  const handleSubmit = ({ formData }) => {
    setRefinementData(slug, formData);
    setRefineFormMode(slug, false);
  };

  const handleEdit = () => {
    setRefineFormMode(slug, true);
  };

  const renderReadMode = () => {
    const formData = refinementData[slug] || {};
    return (
      <div>
        {Object.keys(formData).length > 0 ? (
          Object.keys(formData).map((key) => (
            <div key={key} className="mb-4" style={{ marginBottom: '1rem' }}>
              <label
                className="block text-sm font-bold text-gray-700 mb-1"
                style={{ display: 'block', fontSize: '0.875rem', fontWeight: '700', color: '#4B5563', marginBottom: '0.25rem' }}
              >
                {key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1')}
              </label>
              <p className="text-gray-600" style={{ color: '#4B5563' }}>
                {formData[key] || 'Not provided'}
              </p>
            </div>
          ))
        ) : (
          <p className="text-gray-500" style={{ color: '#6B7280' }}>
            No data submitted yet
          </p>
        )}
        <div className="flex justify-end">
          <button onClick={handleEdit} className="text-blue-600 hover:text-blue-800">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6" style={{ width: '1.5rem', height: '1.5rem' }}>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div>
      {schema && uiSchema ? (
        refineFormModes[slug] ? (
          <Form
            schema={schema}
            uiSchema={uiSchema}
            formData={refinementData[slug] || {}}
            validator={validator}
            onSubmit={handleSubmit}
            templates={{ FieldTemplate, ButtonTemplates: { SubmitButton } }}
            widgets={{ text: TextWidget }}
            onChange={({ formData }) => setRefinementData(slug, formData)}
          />
        ) : (
          renderReadMode()
        )
      ) : (
        <p>Loading form...</p>
      )}
    </div>
  );
}