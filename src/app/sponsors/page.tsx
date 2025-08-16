'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '../store/useStore';

interface Sponsor {
  name: string;
  documents: File[];
}

export default function Sponsors() {
  const router = useRouter();
  const { sponsorsData, setSponsorsData, setCurrentStep, setCompletedSteps, completedSteps } = useStore();

  const isCompleted = completedSteps.includes('sponsors');

  const [isEditing, setIsEditing] = useState(false);
  const [localSponsors, setLocalSponsors] = useState<Sponsor[]>([]);
  const [currentSponsorName, setCurrentSponsorName] = useState('');
  const [currentDocuments, setCurrentDocuments] = useState<File[]>([]);
  const [editingIndex, setEditingIndex] = useState(-1);
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    if (isCompleted && isEditing) {
      setLocalSponsors([...sponsorsData]);
    }
  }, [isCompleted, isEditing, sponsorsData]);

  const addOrUpdateSponsor = () => {
    if (currentSponsorName.trim()) {
      const documentsToUse =
        currentDocuments.length > 0
          ? [...currentDocuments]
          : editingIndex !== -1
          ? localSponsors[editingIndex].documents
          : [];
      if (documentsToUse.length === 0 && editingIndex === -1) {
        alert('Please provide at least one document for a new sponsor.');
        return;
      }
      const newSponsor = { name: currentSponsorName.trim(), documents: documentsToUse };
      let updatedSponsors;
      if (editingIndex !== -1) {
        updatedSponsors = [...localSponsors];
        updatedSponsors[editingIndex] = newSponsor;
        setEditingIndex(-1);
      } else {
        updatedSponsors = [...localSponsors, newSponsor];
      }
      setLocalSponsors(updatedSponsors);
      setCurrentSponsorName('');
      setCurrentDocuments([]);
    } else {
      alert('Please provide a sponsor name.');
    }
  };

  const handleEdit = (index: number) => {
    const sponsor = localSponsors[index];
    setCurrentSponsorName(sponsor.name);
    setCurrentDocuments([]);
    setEditingIndex(index);
  };

  const handleDelete = (index: number) => {
    const updated = localSponsors.filter((_, i) => i !== index);
    setLocalSponsors(updated);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setCurrentDocuments(files);
    }
  };

  const handleSave = () => {
    if (localSponsors.length > 0 && localSponsors.every((p) => p.documents.length > 0)) {
      setSponsorsData(localSponsors);
      setIsEditing(false);
    } else {
      alert('Please ensure all sponsors have at least one document.');
    }
  };

  const handleComplete = () => {
    if (localSponsors.length > 0 && localSponsors.every((p) => p.documents.length > 0)) {
      setSponsorsData(localSponsors);
      setCompletedSteps([...completedSteps, 'sponsors']);
      setCurrentStep('faqs');
      setIsNavigating(true);
      router.push('/faqs');
    } else {
      alert('Please add at least one sponsor with at least one document.');
    }
  };

  const renderForm = (isEditMode: boolean = false) => (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{isEditMode ? 'Sponsors (Editing)' : 'Sponsors'}</h1>
      <div className="mb-4">
        <input
          type="text"
          value={currentSponsorName}
          onChange={(e) => setCurrentSponsorName(e.target.value)}
          placeholder="Sponsor Name"
          className="border p-2 mr-2"
          disabled={isNavigating}
        />
        <input
          type="file"
          multiple
          onChange={handleFileChange}
          className="border p-2 mr-2"
          disabled={isNavigating}
        />
        <button
          onClick={addOrUpdateSponsor}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:opacity-50"
          disabled={isNavigating}
        >
          {editingIndex !== -1 ? 'Update Sponsor' : 'Add Sponsor'}
        </button>
      </div>
      {editingIndex !== -1 && (
        <div className="mb-4">
          <p>Current documents (will be kept if no new upload):</p>
          <ul className="ml-4 list-disc">
            {localSponsors[editingIndex].documents.map((doc, docIndex) => (
              <li key={docIndex} className="text-sm text-gray-600">
                {doc.name}
              </li>
            ))}
          </ul>
        </div>
      )}
      <ul className="mb-4 space-y-4">
        {localSponsors.map((sponsor, index) => (
          <li key={index}>
            <div className="font-medium flex justify-between items-center">
              {sponsor.name}
              <div>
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
            </div>
            <ul className="ml-4 list-disc">
              {sponsor.documents.map((doc, docIndex) => (
                <li key={docIndex} className="text-sm text-gray-600">
                  {doc.name}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <div className="flex justify-center mt-4">
        <button
          onClick={isEditMode ? handleSave : handleComplete}
          className="bg-blue-500 text-white text-xl px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
          disabled={isNavigating}
        >
          →
        </button>
        {isEditMode && (
          <button
            onClick={() => setIsEditing(false)}
            className="ml-2 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 disabled:opacity-50"
            disabled={isNavigating}
          >
            Cancel
          </button>
        )}
      </div>
    </div>
  );

  const renderView = () => (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Sponsors (Completed)</h1>
      {sponsorsData.length > 0 ? (
        <ul className="space-y-4">
          {sponsorsData.map((sponsor, index) => (
            <li key={index}>
              <div className="font-medium">{sponsor.name}</div>
              <ul className="ml-4 list-disc">
                {sponsor.documents.map((doc, docIndex) => (
                  <li key={docIndex} className="text-sm text-gray-600">
                    {doc.name}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No sponsors added.</p>
      )}
      <div className="flex justify-center mt-4">
        <button
          onClick={() => setIsEditing(true)}
          className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 disabled:opacity-50 mr-2"
          disabled={isNavigating}
        >
          Edit
        </button>
        <button
          onClick={() => {
            setIsNavigating(true);
            router.push('/faqs');
          }}
          className="bg-blue-500 text-white text-xl px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
          disabled={isNavigating}
        >
          →
        </button>
      </div>
    </div>
  );

  if (isCompleted) {
    return isEditing ? renderForm(true) : renderView();
  }

  return renderForm();
}