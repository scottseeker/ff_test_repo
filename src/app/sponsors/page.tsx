'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '../store/useStore';
import Card from '../components/Card';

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
    if (isCompleted || sponsorsData.length > 0) {
      setViewMode('review');
    } else {
      setViewMode('form');
    }
  }, [isCompleted, sponsorsData]);

  const addOrUpdateSponsor = (switchToReview = false) => {
    if (currentSponsorName.trim()) {
      const documentsToUse =
        currentDocuments.length > 0
          ? [...currentDocuments]
          : editingIndex !== -1
          ? sponsorsData[editingIndex].documents
          : [];
      if (documentsToUse.length === 0 && editingIndex === -1) {
        alert('Please provide at least one document for a new sponsor.');
        return;
      }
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
      if (switchToReview) {
        setViewMode('review');
      }
    } else if (switchToReview && sponsorsData.length > 0) {
      setViewMode('review');
    } else {
      alert('Please provide a sponsor name.');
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
      <h1 className="text-3xl font-bold mb-4">{editingIndex !== -1 ? 'Edit Sponsor' : 'Add Sponsor'}</h1>
      <div className="mb-4">
        <label htmlFor="sponsorName" className="block text-sm font-medium text-gray-700 mb-1">
          Plan Sponsor&apos;s Name
        </label>
        <input
          id="sponsorName"
          type="text"
          value={currentSponsorName}
          onChange={(e) => setCurrentSponsorName(e.target.value)}
          placeholder="Enter sponsor name"
          className="border p-2 w-full rounded"
          disabled={isNavigating}
        />
      </div>
      <div className="mb-4">
        <label htmlFor="sponsorDocuments" className="block text-sm font-medium text-gray-700 mb-1">
          Plan Sponsor Documents
        </label>
        <div className="relative">
          <input
            id="sponsorDocuments"
            type="file"
            multiple
            onChange={handleFileChange}
            className="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
            disabled={isNavigating}
          />
          <div
            className={`flex items-center justify-center h-32 bg-blue-100 border-2 border-dashed border-blue-300 rounded-lg text-blue-600 text-lg ${
              isNavigating ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-200'
            }`}
          >
            Click to Select or Drag & Drop Files
          </div>
        </div>
        {currentDocuments.length > 0 && (
          <div className="mt-2">
            <p className="text-sm font-medium text-gray-700">Selected Files:</p>
            <ul className="ml-4 list-disc text-sm text-gray-600">
              {currentDocuments.map((doc, docIndex) => (
                <li key={docIndex}>{doc.name}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <div className="flex justify-center mt-4">
        <button
          onClick={() => addOrUpdateSponsor(false)}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:opacity-50 mr-2"
          disabled={isNavigating}
        >
          Add Another Sponsor
        </button>
        <button
          onClick={() => addOrUpdateSponsor(true)}
          className="bg-blue-500 text-white text-xl px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50 mr-2"
          disabled={isNavigating}
        >
          →
        </button>
        {(currentSponsorName || currentDocuments.length > 0 || editingIndex !== -1) && (
          <button
            onClick={() => {
              setCurrentSponsorName('');
              setCurrentDocuments([]);
              setEditingIndex(-1);
            }}
            className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 disabled:opacity-50"
            disabled={isNavigating}
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  );

  const renderReview = () => (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Sponsor Review</h1>
      {sponsorsData.length > 0 ? (
        sponsorsData.map((sponsor, index) => (
          <Card key={index} title={sponsor.name}>
            <ul className="ml-4 list-disc">
              {sponsor.documents.map((doc, docIndex) => (
                <li key={docIndex} className="text-sm">
                  {doc.name}
                </li>
              ))}
            </ul>
            <div className="flex justify-end mt-2">
              <button
                onClick={() => handleEdit(index)}
                className="bg-yellow-500 text-white px-2 py-1 rounded mr-2 hover:bg-yellow-600 disabled:opacity-50"
                disabled={isNavigating}
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(index)}
                className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 disabled:opacity-50"
                disabled={isNavigating}
              >
                Delete
              </button>
            </div>
          </Card>
        ))
      ) : (
        <p className="text-gray-500">No sponsors added.</p>
      )}
      <div className="flex justify-center mt-4">
        <button
          onClick={() => setViewMode('form')}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:opacity-50 mr-2"
          disabled={isNavigating}
        >
          Add Another Sponsor
        </button>
        <button
          onClick={handleComplete}
          className="bg-blue-500 text-white text-xl px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
          disabled={isNavigating}
        >
          →
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex justify-between gap-2 mb-6">
        <div
          className={`flex-1 text-center py-2 rounded-l-lg ${
            sponsorsData.length > 0 ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'
          }`}
        >
          1. Add Plan Sponsors
        </div>
        <div
          className={`flex-1 text-center py-2 rounded-r-lg ${
            isCompleted ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'
          }`}
        >
          2. Review Plan Sponsors
        </div>
      </div>
      {viewMode === 'form' ? renderForm() : renderReview()}
    </div>
  );
}