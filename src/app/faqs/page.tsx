'use client';

import { JSXElementConstructor, Key, ReactElement, ReactNode, ReactPortal, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '../store/useStore';
import Papa from 'papaparse';

interface FAQ {
  question: string;
  answer: string;
}

export default function FAQs() {
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [currentAnswer, setCurrentAnswer] = useState('');
  const router = useRouter();
  const { faqsData, setFaqsData, setCurrentStep, setCompletedSteps, completedSteps } = useStore();

  const isCompleted = completedSteps.includes('faqs');

  const addFAQ = () => {
    if (currentQuestion && currentAnswer) {
      setFaqs([...faqs, { question: currentQuestion, answer: currentAnswer }]);
      setCurrentQuestion('');
      setCurrentAnswer('');
    }
  };

  const handleCSVUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      Papa.parse(e.target.files[0], {
        header: true,
        complete: (results) => {
          const newFaqs = results.data
            .filter((row: any) => row.Question && row.Answer)
            .map((row: any) => ({ question: row.Question, answer: row.Answer }));
          setFaqs([...faqs, ...newFaqs]);
        },
      });
    }
  };

  const handleComplete = () => {
    setFaqsData(faqs);
    setCompletedSteps([...completedSteps, 'faqs']);
    setCurrentStep('finish');
    router.push('/finish');
  };

  if (isCompleted) {
    return (
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">FAQs (Completed)</h1>
        {faqsData.length > 0 ? (
          <ul className="space-y-4">
            {faqsData.map((faq: { question: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; answer: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; }, index: Key | null | undefined) => (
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
          onClick={() => router.push('/finish')}
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Next
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">FAQs</h1>
      <div className="mb-4">
        <input
          type="text"
          value={currentQuestion}
          onChange={(e) => setCurrentQuestion(e.target.value)}
          placeholder="Question"
          className="border p-2 mr-2 w-full mb-2"
        />
        <textarea
          value={currentAnswer}
          onChange={(e) => setCurrentAnswer(e.target.value)}
          placeholder="Answer"
          className="border p-2 mr-2 w-full"
        />
        <button
          onClick={addFAQ}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 mt-2"
        >
          Add FAQ
        </button>
      </div>
      <input
        type="file"
        accept=".csv"
        onChange={handleCSVUpload}
        className="mb-4"
      />
      <ul className="mb-4">
        {faqs.map((faq, index) => (
          <li key={index}>
            <strong>Q:</strong> {faq.question} <br />
            <strong>A:</strong> {faq.answer}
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