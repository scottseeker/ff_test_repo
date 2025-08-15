'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '../store/useStore';

interface Provider {
  name: string;
  documents: File[];
}

export default function Providers() {
  const [providers, setProviders] = useState<Provider[]>([]);
  const [currentProviderName, setCurrentProviderName] = useState('');
  const [currentDocuments, setCurrentDocuments] = useState<File[]>([]);
  const router = useRouter();
  const { providersData, setProvidersData, setCurrentStep, setCompletedSteps, completedSteps } = useStore();

  const isCompleted = completedSteps.includes('providers');

  const addProvider = () => {
    if (currentProviderName.trim() && currentDocuments.length > 0) {
      const newProvider = { name: currentProviderName.trim(), documents: [...currentDocuments] };
      setProviders((prev) => {
        const updatedProviders = [...prev, newProvider];
        console.log('Updated Providers:', updatedProviders); // Debugging
        return updatedProviders;
      });
      setCurrentProviderName('');
      setCurrentDocuments([]);
    } else {
      alert('Please provide a provider name and at least one document.');
    }
  };

  const handleComplete = () => {
    console.log('Providers on Complete:', providers); // Debugging
    if (providers.length > 0 && providers.every((p) => p.documents.length > 0)) {
      setProvidersData(providers);
      setCompletedSteps([...completedSteps, 'providers']);
      setCurrentStep('faqs');
      router.push('/faqs');
    } else {
      alert('Please add at least one provider with at least one document.');
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setCurrentDocuments(files);
      console.log('Selected Files:', files); // Debugging
    }
  };

  if (isCompleted) {
    return (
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
          onClick={() => router.push('/faqs')}
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Next
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Providers</h1>
      <div className="mb-4">
        <input
          type="text"
          value={currentProviderName}
          onChange={(e) => setCurrentProviderName(e.target.value)}
          placeholder="Provider Name"
          className="border p-2 mr-2"
        />
        <input
          type="file"
          multiple
          onChange={handleFileChange}
          className="border p-2 mr-2"
        />
        <button
          onClick={addProvider}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Add Provider
        </button>
      </div>
      <ul className="mb-4">
        {providers.map((provider, index) => (
          <li key={index}>
            {provider.name} - {provider.documents.length} document(s)
          </li>
        ))}
      </ul>
      <button
        onClick={handleComplete}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Complete
      </button>
    </div>
  );
}