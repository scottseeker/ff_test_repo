'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '../store/useStore';
import Papa from 'papaparse';

interface FAQ {
  question: string;
  answer: string;
}

export default function FAQs() {
  const router = useRouter();
  const { faqsData, setFaqsData, setCurrentStep, setCompletedSteps, completedSteps } = useStore();

  const isCompleted = completedSteps.includes('faqs');

  const [isEditing, setIsEditing] = useState(false);
  const [localFaqs, setLocalFaqs] = useState<FAQ[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [editingIndex, setEditingIndex] = useState(-1);
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    if (isCompleted && isEditing) {
      setLocalFaqs([...faqsData]);
    }
  }, [isCompleted, isEditing, faqsData]);

  const addOrUpdateFAQ = () => {
    if (currentQuestion.trim() && currentAnswer.trim()) {
      const newFAQ = { question: currentQuestion.trim(), answer: currentAnswer.trim() };
      let updatedFaqs;
      if (editingIndex !== -1) {
        updatedFaqs = [...localFaqs];
        updatedFaqs[editingIndex] = newFAQ;
        setEditingIndex(-1);
      } else {
        updatedFaqs = [...localFaqs, newFAQ];
      }
      setLocalFaqs(updatedFaqs);
      setCurrentQuestion('');
      setCurrentAnswer('');
    } else {
      alert('Please provide both question and answer.');
    }
  };

  const handleEdit = (index: number) => {
    const faq = localFaqs[index];
    setCurrentQuestion(faq.question);
    setCurrentAnswer(faq.answer);
    setEditingIndex(index);
  };

  const handleDelete = (index: number) => {
    const updated = localFaqs.filter((_, i) => i !== index);
    setLocalFaqs(updated);
  };

  const handleCSVUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      Papa.parse(e.target.files[0], {
        header: true,
        complete: (results) => {
          const newFaqs = results.data
            .filter((row: any) => row.Question && row.Answer)
            .map((row: any) => ({ question: row.Question, answer: row.Answer }));
          setLocalFaqs([...localFaqs, ...newFaqs]);
        },
      });
    }
  };

  const handleSave = () => {
    setFaqsData(localFaqs);
    setIsEditing(false);
  };

  const handleComplete = () => {
    setFaqsData(localFaqs);
    setCompletedSteps([...completedSteps, 'faqs']);
    setCurrentStep('verify');
    setIsNavigating(true);
    router.push('/review/verify');
  };

  const renderForm = (isEditMode: boolean = false) => (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{isEditMode ? 'FAQs (Editing)' : 'FAQs'}</h1>
      <div className="mb-4">
        <input
          type="text"
          value={currentQuestion}
          onChange={(e) => setCurrentQuestion(e.target.value)}
          placeholder="Question"
          className="border p-2 mr-2 w-full mb-2"
          disabled={isNavigating}
        />
        <textarea
          value={currentAnswer}
          onChange={(e) => setCurrentAnswer(e.target.value)}
          placeholder="Answer"
          className="border p-2 mr-2 w-full"
          disabled={isNavigating}
        />
        <button
          onClick={addOrUpdateFAQ}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 mt-2 disabled:opacity-50"
          disabled={isNavigating}
        >
          {editingIndex !== -1 ? 'Update FAQ' : 'Add FAQ'}
        </button>
      </div>
      <input
        type="file"
        accept=".csv"
        onChange={handleCSVUpload}
        className="mb-4"
        disabled={isNavigating}
      />
      <ul className="mb-4 space-y-4">
        {localFaqs.map((faq, index) => (
          <li key={index}>
            <div className="flex justify-between items-start">
              <div>
                <strong>Q:</strong> {faq.question} <br />
                <strong>A:</strong> {faq.answer}
              </div>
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
      <h1 className="text-3xl font-bold mb-4">FAQs (Completed)</h1>
      {faqsData.length > 0 ? (
        <ul className="space-y-4">
          {faqsData.map((faq, index) => (
            <li key={index}>
              <p className="font-medium">Q: {faq.question}</p>
              <p className="text-gray-600">A: {faq.answer}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No FAQs added.</p>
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
          router.push('/review/verify');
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