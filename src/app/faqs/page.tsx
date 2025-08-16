'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '../store/useStore';
import Papa from 'papaparse';
import Card from '../components/Card';

interface FAQ {
  question: string;
  answer: string;
}

export default function FAQs() {
  const router = useRouter();
  const { faqsData, setFaqsData, setCurrentStep, setCompletedSteps, completedSteps } = useStore();

  const isCompleted = completedSteps.includes('faqs');

  const [viewMode, setViewMode] = useState<'form' | 'review'>((isCompleted || faqsData.length > 0) ? 'review' : 'form');
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [currentAnswer, setCurrentAnswer] = useState('');
  const [editingIndex, setEditingIndex] = useState(-1);
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    setViewMode((isCompleted || faqsData.length > 0) ? 'review' : 'form');
  }, []); // Empty dependency array to run only on mount

  const addOrUpdateFAQ = (switchToReview = false) => {
    const isValid = currentQuestion.trim() && currentAnswer.trim();
    if (isValid) {
      const newFAQ = { question: currentQuestion.trim(), answer: currentAnswer.trim() };
      let updatedFaqs = [...faqsData];
      if (editingIndex !== -1) {
        updatedFaqs[editingIndex] = newFAQ;
        setEditingIndex(-1);
      } else {
        updatedFaqs.push(newFAQ);
      }
      setFaqsData(updatedFaqs);
      setCurrentQuestion('');
      setCurrentAnswer('');
    }
    if (switchToReview) {
      setViewMode('review');
    } else if (!isValid && !switchToReview) {
      alert('Please provide both question and answer.');
    }
  };

  const handleEdit = (index: number) => {
    const faq = faqsData[index];
    setCurrentQuestion(faq.question);
    setCurrentAnswer(faq.answer);
    setEditingIndex(index);
    setViewMode('form');
  };

  const handleDelete = (index: number) => {
    const updated = faqsData.filter((_, i) => i !== index);
    setFaqsData(updated);
  };

  const handleCSVUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      Papa.parse(e.target.files[0], {
        header: true,
        complete: (results) => {
          const newFaqs = results.data
            .filter((row: any) => row.Question && row.Answer)
            .map((row: any) => ({ question: row.Question, answer: row.Answer }));
          setFaqsData([...faqsData, ...newFaqs]);
          setViewMode('review');
        },
      });
    }
  };

  const handleComplete = () => {
    setCompletedSteps([...completedSteps, 'faqs']);
    setCurrentStep('test');
    setIsNavigating(true);
    router.push('/test');
  };

  const renderForm = () => (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">{editingIndex !== -1 ? 'Edit FAQ' : 'Add FAQ'}</h1>
      <div className="mb-4">
        <label htmlFor="faqQuestion" className="block text-sm font-medium text-gray-700 mb-1">
          Question
        </label>
        <input
          id="faqQuestion"
          type="text"
          value={currentQuestion}
          onChange={(e) => setCurrentQuestion(e.target.value)}
          placeholder="Enter question"
          className="border p-2 w-full rounded mb-2"
          disabled={isNavigating}
        />
        <label htmlFor="faqAnswer" className="block text-sm font-medium text-gray-700 mb-1">
          Answer
        </label>
        <textarea
          id="faqAnswer"
          value={currentAnswer}
          onChange={(e) => setCurrentAnswer(e.target.value)}
          placeholder="Enter answer"
          className="border p-2 w-full rounded"
          disabled={isNavigating}
        />
      </div>
      <div className="mb-4">
        <label htmlFor="faqCSV" className="block text-sm font-medium text-gray-700 mb-1">
          Upload FAQs (CSV)
        </label>
        <input
          id="faqCSV"
          type="file"
          accept=".csv"
          onChange={handleCSVUpload}
          className="border p-2 w-full rounded"
          disabled={isNavigating}
        />
      </div>
      <div className="flex justify-center mt-4">
        <button
          onClick={() => addOrUpdateFAQ(false)}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:opacity-50 mr-2"
          disabled={isNavigating}
        >
          Add Another FAQ
        </button>
        <button
          onClick={() => addOrUpdateFAQ(true)}
          className="bg-blue-500 text-white text-xl px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50 mr-2"
          disabled={isNavigating}
        >
          →
        </button>
        {(currentQuestion || currentAnswer || editingIndex !== -1) && (
          <button
            onClick={() => {
              setCurrentQuestion('');
              setCurrentAnswer('');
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
      <h1 className="text-3xl font-bold mb-4">Review FAQs</h1>
      {faqsData.length > 0 ? (
        faqsData.map((faq, index) => (
          <Card key={index} title={`Q: ${faq.question}`}>
            <p>A: {faq.answer}</p>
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
        <p className="text-gray-500">No FAQs added.</p>
      )}
      <div className="flex justify-center mt-4">
        <button
          onClick={() => setViewMode('form')}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:opacity-50 mr-2"
          disabled={isNavigating}
        >
          Add Another FAQ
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
            faqsData.length > 0 ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'
          }`}
        >
          1. Add FAQs
        </div>
        <div
          className={`flex-1 text-center py-2 rounded-r-lg ${
            isCompleted ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-600'
          }`}
        >
          2. Review FAQs
        </div>
      </div>
      {viewMode === 'form' ? renderForm() : renderReview()}
    </div>
  );
}