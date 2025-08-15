"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "../context/AppContext";

interface Provider {
  name: string;
  documents: File[];
}

export default function Providers() {
  const [providers, setProviders] = useState<Provider[]>([]);
  const [currentProviderName, setCurrentProviderName] = useState("");
  const [currentDocuments, setCurrentDocuments] = useState<File[]>([]);
  const router = useRouter();
  const { setProvidersData, setCurrentStep, setCompletedSteps, completedSteps } = useAppContext();

  const addProvider = () => {
    if (currentProviderName && currentDocuments.length > 0) {
      setProviders([
        ...providers,
        { name: currentProviderName, documents: currentDocuments },
      ]);
      setCurrentProviderName("");
      setCurrentDocuments([]);
    }
  };

  const handleComplete = () => {
    console.log(providers);
    if (providers.length > 0) {
      setProvidersData(providers);
      setCompletedSteps([...completedSteps, "providers"]);
      setCurrentStep("faqs");
      router.push("/faqs");
    } else {
      alert("Please add at least one provider.");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setCurrentDocuments(Array.from(e.target.files));
    }
  };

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
            {provider.name} - {provider.documents.length} documents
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