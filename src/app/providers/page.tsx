'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '../store/useStore';

interface Provider {
  name: string;
  documents: File[];
}

export default function Providers() {
  const router = useRouter();
  const { providersData, setProvidersData, setCurrentStep, setCompletedSteps, completedSteps } = useStore();

  const isCompleted = completedSteps.includes('providers');

  const [isEditing, setIsEditing] = useState(false);
  const [localProviders, setLocalProviders] = useState<Provider[]>([]);
  const [currentProviderName, setCurrentProviderName] = useState('');
  const [currentDocuments, setCurrentDocuments] = useState<File[]>([]);
  const [editingIndex, setEditingIndex] = useState(-1);
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    if (isCompleted && isEditing) {
      setLocalProviders([...providersData]);
    }
  }, [isCompleted, isEditing, providersData]);

  const addOrUpdateProvider = () => {
    if (currentProviderName.trim()) {
      const documentsToUse =
        currentDocuments.length > 0
          ? [...currentDocuments]
          : editingIndex !== -1
          ? localProviders[editingIndex].documents
          : [];
      if (documentsToUse.length === 0 && editingIndex === -1) {
        alert('Please provide at least one document for a new provider.');
        return;
      }
      const newProvider = { name: currentProviderName.trim(), documents: documentsToUse };
      let updatedProviders;
      if (editingIndex !== -1) {
        updatedProviders = [...localProviders];
        updatedProviders[editingIndex] = newProvider;
        setEditingIndex(-1);
      } else {
        updatedProviders = [...localProviders, newProvider];
      }
      setLocalProviders(updatedProviders);
      setCurrentProviderName('');
      setCurrentDocuments([]);
    } else {
      alert('Please provide a provider name.');
    }
  };

  const handleEdit = (index: number) => {
    const provider = localProviders[index];
    setCurrentProviderName(provider.name);
    setCurrentDocuments([]);
    setEditingIndex(index);
  };

  const handleDelete = (index: number) => {
    const updated = localProviders.filter((_, i) => i !== index);
    setLocalProviders(updated);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setCurrentDocuments(files);
    }
  };

  const handleSave = () => {
    if (localProviders.length > 0 && localProviders.every((p) => p.documents.length > 0)) {
      setProvidersData(localProviders);
      setIsEditing(false);
    } else {
      alert('Please ensure all providers have at least one document.');
    }
  };

  const handleComplete = () => {
    if (localProviders.length > 0 && localProviders.every((p) => p.documents.length > 0)) {
      setProvidersData(localProviders);
      setCompletedSteps([...completedSteps, 'providers']);
      setCurrentStep('faqs');
      setIsNavigating(true);
      router.push('/faqs');
    } else {
      alert('Please add at least one provider with at least one document.');
    }
  };

  const renderForm = (isEditMode: boolean = false) => (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{isEditMode ? 'Providers (Editing)' : 'Providers'}</h1>
      <div className="mb-4">
        <input
          type="text"
          value={currentProviderName}
          onChange={(e) => setCurrentProviderName(e.target.value)}
          placeholder="Provider Name"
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
          onClick={addOrUpdateProvider}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:opacity-50"
          disabled={isNavigating}
        >
          {editingIndex !== -1 ? 'Update Provider' : 'Add Provider'}
        </button>
      </div>
      {editingIndex !== -1 && (
        <div className="mb-4">
          <p>Current documents (will be kept if no new upload):</p>
          <ul className="ml-4 list-disc">
            {localProviders[editingIndex].documents.map((doc, docIndex) => (
              <li key={docIndex} className="text-sm text-gray-600">
                {doc.name}
              </li>
            ))}
          </ul>
        </div>
      )}
      <ul className="mb-4 space-y-4">
        {localProviders.map((provider, index) => (
          <li key={index}>
            <div className="font-medium flex justify-between items-center">
              {provider.name}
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
              {provider.documents.map((doc, docIndex) => (
                <li key={docIndex} className="text-sm text-gray-600">
                  {doc.name}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      <button
        onClick={isEditMode ? handleSave : handleComplete}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
        disabled={isNavigating}
      >
        Continue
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
  );

  const renderView = () => (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Providers (Completed)</h1>
      {providersData.length > 0 ? (
        <ul className="space-y-4">
          {providersData.map((provider, index) => (
            <li key={index}>
              <div className="font-medium">{provider.name}</div>
              <ul className="ml-4 list-disc">
                {provider.documents.map((doc, docIndex) => (
                  <li key={docIndex} className="text-sm text-gray-600">
                    {doc.name}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No providers added.</p>
      )}
      <button
        onClick={() => setIsEditing(true)}
        className="mt-4 bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 disabled:opacity-50"
        disabled={isNavigating}
      >
        Edit
      </button>
      <button
        onClick={() => {
          setIsNavigating(true);
          router.push('/faqs');
        }}
        className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
        disabled={isNavigating}
      >
        Continue
      </button>
    </div>
  );

  if (isCompleted) {
    return isEditing ? renderForm(true) : renderView();
  }

  return renderForm();
}