'use client';

import { useState, useEffect, useRef } from 'react';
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
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const isMounted = useRef(true);

  useEffect(() => {
    if (isCompleted && isEditing) {
      setLocalFaqs([...faqsData]);
    }
    return () => {
      isMounted.current = false;
    };
  }, [isCompleted, isEditing, faqsData]);

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (isProcessing) {
      console.log('FAQs: Starting progress bar');
      timer = setInterval(() => {
        setProgress((prev) => {
          const newProgress = prev + 10;
          console.log(`FAQs: Progress updated to ${newProgress}%`);
          if (newProgress >= 100) {
            clearInterval(timer!);          
              console.log('FAQs: Progress complete, navigating to /test');
              router.push('/test');           
            return 100;
          }
          return newProgress;
        });
      }, 1000);
    }
    return () => {
      if (timer) {
        console.log('FAQs: Cleaning up progress bar timer');
        clearInterval(timer);
      }
      isMounted.current = false;
    };
  }, [isProcessing, setCurrentStep]);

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
    setIsProcessing(true);
  };

  const handleComplete = () => {
    console.log('handling complete');
    setFaqsData(localFaqs);
    setCompletedSteps([...completedSteps, 'faqs']);
    setIsProcessing(true);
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
          disabled={isProcessing}
        />
        <textarea
          value={currentAnswer}
          onChange={(e) => setCurrentAnswer(e.target.value)}
          placeholder="Answer"
          className="border p-2 mr-2 w-full"
          disabled={isProcessing}
        />
        <button
          onClick={addOrUpdateFAQ}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 mt-2 disabled:opacity-50"
          disabled={isProcessing}
        >
          {editingIndex !== -1 ? 'Update FAQ' : 'Add FAQ'}
        </button>
      </div>
      <input
        type="file"
        accept=".csv"
        onChange={handleCSVUpload}
        className="mb-4"
        disabled={isProcessing}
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
                  disabled={isProcessing}
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(index)}
                  className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 disabled:opacity-50"
                  disabled={isProcessing}
                >
                  Delete
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      {isProcessing ? (
        <div className="mt-4">
          <p className="mb-2">Processing...</p>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div
              className="bg-blue-500 h-4 rounded-full transition-all duration-1000 ease-linear"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      ) : (
        <div className="flex justify-center mt-4">
          <button
            onClick={isEditMode ? handleSave : handleComplete}
            className="bg-blue-500 text-white text-xl px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
            disabled={isProcessing}
          >
            →
          </button>
          {isEditMode && (
            <button
              onClick={() => setIsEditing(false)}
              className="ml-2 bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 disabled:opacity-50"
              disabled={isProcessing}
            >
              Cancel
            </button>
          )}
        </div>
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
      {isProcessing ? (
        <div className="mt-4">
          <p className="mb-2">Processing...</p>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div
              className="bg-blue-500 h-4 rounded-full transition-all duration-1000 ease-linear"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      ) : (
        <div className="flex justify-center mt-4">
          <button
            onClick={() => setIsEditing(true)}
            className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600 disabled:opacity-50 mr-2"
            disabled={isProcessing}
          >
            Edit
          </button>
          <button
            onClick={() => setIsProcessing(true)}
            className="bg-blue-500 text-white text-xl px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
            disabled={isProcessing}
          >
            →
          </button>
        </div>
      )}
    </div>
  );

  if (isCompleted) {
    return isEditing ? renderForm(true) : renderView();
  }

  return renderForm();
}