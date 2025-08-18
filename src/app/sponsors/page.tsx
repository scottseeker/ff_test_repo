'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '../store/useStore';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';

interface Sponsor {
  name: string;
  documents: File[];
}

export default function Sponsors() {
  const router = useRouter();
  const { sponsorsData, setSponsorsData, setCurrentStep, setCompletedSteps, completedSteps } = useStore();

  const isCompleted = completedSteps.includes('sponsors');

  const [viewMode, setViewMode] = useState<'form' | 'review'>((isCompleted || sponsorsData.length > 0) ? 'review' : 'form');
  const [currentSponsorName, setCurrentSponsorName] = useState('');
  const [currentDocuments, setCurrentDocuments] = useState<File[]>([]);
  const [editingIndex, setEditingIndex] = useState(-1);
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    setViewMode((isCompleted || sponsorsData.length > 0) ? 'review' : 'form');
  }, []); // Empty dependency array to run only on mount

  const addOrUpdateSponsor = (switchToReview = false) => {
    const isValid = currentSponsorName.trim() && (currentDocuments.length > 0 || (editingIndex !== -1 && sponsorsData[editingIndex].documents.length > 0));
    if (isValid) {
      const documentsToUse =
        currentDocuments.length > 0
          ? [...currentDocuments]
          : editingIndex !== -1
          ? sponsorsData[editingIndex].documents
          : [];
      const newSponsor = { name: currentSponsorName.trim(), documents: documentsToUse };
      let updatedSponsors = [...sponsorsData];
      if (editingIndex !== -1) {
        updatedSponsors[editingIndex] = newSponsor;
        setEditingIndex(-1);
      } else {
        updatedSponsors.push(newSponsor);
      }
      setSponsorsData(updatedSponsors);
      setCurrentSponsorName('');
      setCurrentDocuments([]);
    }
    if (switchToReview && (isValid || sponsorsData.length > 0)) {
      setViewMode('review');
    } else if (!isValid && !switchToReview) {
      alert('Please provide a sponsor name and at least one document.');
    }
  };

  const handleEdit = (index: number) => {
    const sponsor = sponsorsData[index];
    setCurrentSponsorName(sponsor.name);
    setCurrentDocuments([]);
    setEditingIndex(index);
    setViewMode('form');
  };

  const handleDelete = (index: number) => {
    const updated = sponsorsData.filter((_, i) => i !== index);
    setSponsorsData(updated);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setCurrentDocuments(files);
    }
  };

  const handleBulkUpload = () => {
    alert('[add bulk upload ui here]');
  };

  const handleComplete = () => {
    if (sponsorsData.length > 0 && sponsorsData.every((p) => p.documents.length > 0)) {
      setCompletedSteps([...completedSteps, 'sponsors']);
      setCurrentStep('faqs');
      setIsNavigating(true);
      router.push('/faqs');
    } else {
      alert('Please add at least one sponsor with at least one document.');
    }
  };

  const renderForm = () => (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4" style={{ fontSize: '1.875rem', fontWeight: '700', marginBottom: '1rem' }}>
        {editingIndex !== -1 ? 'Edit Sponsor' : 'Add Sponsor'}
      </h1>
      <div className="flex justify-end mb-4" style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }}>
        <button
          onClick={handleBulkUpload}
          className="bg-blue-600 text-white text-sm px-3 py-1 rounded hover:bg-blue-700 disabled:opacity-50"
          style={{
            backgroundColor: '#2563EB',
            color: '#FFFFFF',
            fontSize: '0.875rem',
            padding: '0.25rem 0.75rem',
            borderRadius: '0.25rem',
            opacity: isNavigating ? 0.5 : 1,
            ':hover': { backgroundColor: '#1D4ED8' },
          }}
        >
          Bulk Upload
        </button>
      </div>
      <div className="mb-4" style={{ marginBottom: '1rem' }}>
        <label
          htmlFor="sponsorName"
          className="block text-sm font-bold text-gray-700 mb-1"
          style={{ display: 'block', fontSize: '0.875rem', fontWeight: '700', color: '#4B5563', marginBottom: '0.25rem' }}
        >
          Plan Sponsor&apos;s Name
        </label>
        <input
          id="sponsorName"
          type="text"
          value={currentSponsorName}
          onChange={(e) => setCurrentSponsorName(e.target.value)}
          placeholder="Enter sponsor name"
          className="border p-2 w-full rounded"
          style={{ border: '1px solid #D1D5DB', padding: '0.5rem', width: '100%', borderRadius: '0.25rem' }}
          disabled={isNavigating}
        />
      </div>
      <div className="mb-4" style={{ marginBottom: '1rem' }}>
        <label
          htmlFor="sponsorDocuments"
          className="block text-sm font-bold text-gray-700 mb-1"
          style={{ display: 'block', fontSize: '0.875rem', fontWeight: '700', color: '#4B5563', marginBottom: '0.25rem' }}
        >
          Plan Sponsor Documents
        </label>
        <div className="relative">
          <input
            id="sponsorDocuments"
            type="file"
            multiple
            onChange={handleFileChange}
            className="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
            style={{ opacity: 0, position: 'absolute', inset: 0, width: '100%', height: '100%', cursor: 'pointer' }}
            disabled={isNavigating}
          />
          <div
            className={`flex items-center justify-center h-32 bg-blue-100 border-2 border-dashed border-blue-300 rounded-lg text-blue-600 text-lg ${
              isNavigating ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-200'
            }`}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '8rem',
              backgroundColor: '#DBEAFE',
              border: '2px dashed #93C5FD',
              borderRadius: '0.5rem',
              color: '#2563EB',
              fontSize: '1.125rem',
              opacity: isNavigating ? 0.5 : 1,
              cursor: isNavigating ? 'not-allowed' : 'pointer',
            }}
          >
            Click to Select or Drag & Drop Files
          </div>
        </div>
        {currentDocuments.length > 0 && (
          <div className="mt-2" style={{ marginTop: '0.5rem' }}>
            <p className="text-sm font-bold text-gray-700" style={{ fontSize: '0.875rem', fontWeight: '700', color: '#4B5563' }}>
              Selected Files:
            </p>
            <div className="text-sm text-gray-600" style={{ fontSize: '0.875rem', color: '#4B5563' }}>
              {currentDocuments.map((doc, docIndex) => (
                <div key={docIndex} className="flex items-center mb-1" style={{ display: 'flex', alignItems: 'center', marginBottom: '0.25rem' }}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    className="w-5 h-5 mr-2 text-gray-500"
                    style={{ width: '1.25rem', height: '1.25rem', marginRight: '0.5rem', color: '#6B7280' }}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                    />
                  </svg>
                  <span>{doc.name}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="flex justify-center mt-4" style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
        <button
          onClick={() => addOrUpdateSponsor(false)}
          className="border border-blue-600 text-blue-600 text-lg px-4 py-2 rounded bg-white hover:bg-blue-50 disabled:opacity-50 mr-2"
          style={{
            border: '1px solid #2563EB',
            color: '#2563EB',
            backgroundColor: '#FFFFFF',
            fontSize: '1.125rem',
            padding: '0.5rem 1rem',
            borderRadius: '0.25rem',
            marginRight: '0.5rem',
            opacity: isNavigating ? 0.5 : 1,
            ':hover': { backgroundColor: '#EFF6FF' },
          }}
        >
          Add Another Sponsor
        </button>
        <button
          onClick={() => addOrUpdateSponsor(true)}
          className="bg-blue-600 text-white text-lg px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          style={{
            backgroundColor: '#2563EB',
            color: '#FFFFFF',
            fontSize: '1.125rem',
            padding: '0.5rem 1rem',
            borderRadius: '0.25rem',
            opacity: isNavigating ? 0.5 : 1,
          }}
        >
          Continue
        </button>
      </div>
    </div>
  );

  const renderReview = () => (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4" style={{ fontSize: '1.875rem', fontWeight: '700', marginBottom: '1rem' }}>
        Sponsor Review
      </h1>
      {sponsorsData.length > 0 ? (
        sponsorsData.map((sponsor, index) => (
          <Card key={index} title="Plan Sponsor Name">
            <p className="text-gray-600 mb-2" style={{ color: '#4B5563', marginBottom: '0.5rem' }}>
              {sponsor.name}
            </p>
            <p className="text-sm font-bold text-gray-700 mb-1" style={{ fontSize: '0.875rem', fontWeight: '700', color: '#4B5563', marginBottom: '0.25rem' }}>
              Attached Documents:
            </p>
            <div className="text-sm text-gray-600" style={{ fontSize: '0.875rem', color: '#4B5563' }}>
              {sponsor.documents.map((doc, docIndex) => (
                <div key={docIndex} className="flex items-center mb-1" style={{ display: 'flex', alignItems: 'center', marginBottom: '0.25rem' }}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    className="w-5 h-5 mr-2 text-gray-500"
                    style={{ width: '1.25rem', height: '1.25rem', marginRight: '0.5rem', color: '#6B7280' }}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                    />
                  </svg>
                  <span>{doc.name}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-end mt-2" style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
              <button
                onClick={() => handleEdit(index)}
                className="text-yellow-500 px-2 py-1 rounded mr-2 hover:bg-yellow-600 hover:text-white disabled:opacity-50"
                style={{
                  color: '#EAB308',
                  padding: '0.25rem 0.5rem',
                  borderRadius: '0.25rem',
                  marginRight: '0.5rem',
                  opacity: isNavigating ? 0.5 : 1,
                }}
              >
                ✏️
              </button>
              <button
                onClick={() => handleDelete(index)}
                className="text-red-500 px-2 py-1 rounded hover:bg-red-600 hover:text-white disabled:opacity-50"
                style={{
                  color: '#EF4444',
                  padding: '0.25rem 0.5rem',
                  borderRadius: '0.25rem',
                  opacity: isNavigating ? 0.5 : 1,
                }}
              >
                🗑️
              </button>
            </div>
          </Card>
        ))
      ) : (
        <p className="text-gray-500" style={{ color: '#6B7280' }}>
          No sponsors added.
        </p>
      )}
      <div className="flex justify-center mt-4" style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
        <button
          onClick={() => setViewMode('form')}
          className="border border-blue-600 text-blue-600 text-lg px-4 py-2 rounded bg-white hover:bg-blue-50 disabled:opacity-50 mr-2"
          style={{
            border: '1px solid #2563EB',
            color: '#2563EB',
            backgroundColor: '#FFFFFF',
            fontSize: '1.125rem',
            padding: '0.5rem 1rem',
            borderRadius: '0.25rem',
            marginRight: '0.5rem',
            opacity: isNavigating ? 0.5 : 1,
            ':hover': { backgroundColor: '#EFF6FF' },
          }}
        >
          Add Another Sponsor
        </button>
        <button
          onClick={handleComplete}
          className="bg-blue-600 text-white text-lg px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          style={{
            backgroundColor: '#2563EB',
            color: '#FFFFFF',
            fontSize: '1.125rem',
            padding: '0.5rem 1rem',
            borderRadius: '0.25rem',
            opacity: isNavigating ? 0.5 : 1,
          }}
        >
          Complete Sponsors
        </button>
      </div>
    </div>
  );

  const progressSteps = [
    { label: '1. Add Plan Sponsors', isCompleted: sponsorsData.length > 0 },
    { label: '2. Review Plan Sponsors', isCompleted: isCompleted },
  ];

  const activeStepIndex = viewMode === 'form' ? 0 : 1;

  return (
    <div className="max-w-2xl mx-auto">
      <ProgressBar steps={progressSteps} activeStepIndex={activeStepIndex} />
      {viewMode === 'form' ? renderForm() : renderReview()}
    </div>
  );
}