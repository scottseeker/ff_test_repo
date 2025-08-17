'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '../store/useStore';
import Papa from 'papaparse';
import Card from '../components/Card';
import ProgressBar from '../components/ProgressBar';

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
    setCurrentStep('refine');
    setIsNavigating(true);
    router.push('/refine');
  };

  const renderForm = () => (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4" style={{ fontSize: '1.875rem', fontWeight: '700', marginBottom: '1rem' }}>
        {editingIndex !== -1 ? 'Edit FAQ' : 'Add FAQ'}
      </h1>
      <div className="mb-4" style={{ marginBottom: '1rem' }}>
        <label
          htmlFor="faqQuestion"
          className="block text-sm font-bold text-gray-700 mb-1"
          style={{ display: 'block', fontSize: '0.875rem', fontWeight: '700', color: '#4B5563', marginBottom: '0.25rem' }}
        >
          Question
        </label>
        <input
          id="faqQuestion"
          type="text"
          value={currentQuestion}
          onChange={(e) => setCurrentQuestion(e.target.value)}
          placeholder="Enter question"
          className="border p-2 w-full rounded mb-2"
          style={{ border: '1px solid #D1D5DB', padding: '0.5rem', width: '100%', borderRadius: '0.25rem', marginBottom: '0.5rem' }}
          disabled={isNavigating}
        />
        <label
          htmlFor="faqAnswer"
          className="block text-sm font-bold text-gray-700 mb-1"
          style={{ display: 'block', fontSize: '0.875rem', fontWeight: '700', color: '#4B5563', marginBottom: '0.25rem' }}
        >
          Answer
        </label>
        <textarea
          id="faqAnswer"
          value={currentAnswer}
          onChange={(e) => setCurrentAnswer(e.target.value)}
          placeholder="Enter answer"
          className="border p-2 w-full rounded"
          style={{ border: '1px solid #D1D5DB', padding: '0.5rem', width: '100%', borderRadius: '0.25rem' }}
          disabled={isNavigating}
        />
      </div>
      <div className="mb-4" style={{ marginBottom: '1rem' }}>
        <label
          htmlFor="faqCSV"
          className="block text-sm font-bold text-gray-700 mb-1"
          style={{ display: 'block', fontSize: '0.875rem', fontWeight: '700', color: '#4B5563', marginBottom: '0.25rem' }}
        >
          Upload FAQs (CSV)
        </label>
        <input
          id="faqCSV"
          type="file"
          accept=".csv"
          onChange={handleCSVUpload}
          className="border p-2 w-full rounded"
          style={{ border: '1px solid #D1D5DB', padding: '0.5rem', width: '100%', borderRadius: '0.25rem' }}
          disabled={isNavigating}
        />
      </div>
      <div className="flex justify-center mt-4" style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
        <button
          onClick={() => addOrUpdateFAQ(false)}
          className="bg-blue-600 text-white text-lg px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50 mr-2"
          style={{
            backgroundColor: '#2563EB',
            color: '#FFFFFF',
            fontSize: '1.125rem',
            padding: '0.5rem 1rem',
            borderRadius: '0.25rem',
            marginRight: '0.5rem',
            opacity: isNavigating ? 0.5 : 1,
          }}
        >
          Add Another FAQ
        </button>
        <button
          onClick={() => addOrUpdateFAQ(true)}
          className="bg-blue-600 text-white text-lg px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50 mr-2"
          style={{
            backgroundColor: '#2563EB',
            color: '#FFFFFF',
            fontSize: '1.125rem',
            padding: '0.5rem 1rem',
            borderRadius: '0.25rem',
            marginRight: '0.5rem',
            opacity: isNavigating ? 0.5 : 1,
          }}
        >
          Review FAQs
        </button>
        {(currentQuestion || currentAnswer || editingIndex !== -1) && (
          <button
            onClick={() => {
              setCurrentQuestion('');
              setCurrentAnswer('');
              setEditingIndex(-1);
            }}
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
            Cancel
          </button>
        )}
      </div>
    </div>
  );

  const renderReview = () => (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4" style={{ fontSize: '1.875rem', fontWeight: '700', marginBottom: '1rem' }}>
        Review FAQs
      </h1>
      {faqsData.length > 0 ? (
        faqsData.map((faq, index) => (
          <Card key={index} title={`Question: ${faq.question}`}>
            <p className="text-gray-600" style={{ color: '#4B5563' }}>
              Answer: {faq.answer}
            </p>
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
          No FAQs added.
        </p>
      )}
      <div className="flex justify-center mt-4" style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
        <button
          onClick={() => setViewMode('form')}
          className="bg-blue-600 text-white text-lg px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50 mr-2"
          style={{
            backgroundColor: '#2563EB',
            color: '#FFFFFF',
            fontSize: '1.125rem',
            padding: '0.5rem 1rem',
            borderRadius: '0.25rem',
            marginRight: '0.5rem',
            opacity: isNavigating ? 0.5 : 1,
          }}
        >
          Add Another FAQ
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
          Continue to Refinement
        </button>
      </div>
    </div>
  );

  const progressSteps = [
    { label: '1. Add FAQs', isCompleted: faqsData.length > 0 },
    { label: '2. Review FAQs', isCompleted: isCompleted },
  ];

  const activeStepIndex = viewMode === 'form' ? 0 : 1;

  return (
    <div className="max-w-2xl mx-auto">
      <ProgressBar steps={progressSteps} activeStepIndex={activeStepIndex} />
      {viewMode === 'form' ? renderForm() : renderReview()}
    </div>
  );
}