'use client';

import { JSXElementConstructor, Key, ReactElement, ReactNode, ReactPortal, useEffect } from 'react';
import { useStore } from '../store/useStore';

export default function Finish() {
  const { providersData, faqsData, setCompletedSteps, completedSteps } = useStore();

  useEffect(() => {
    setCompletedSteps([...completedSteps, 'finish']);
  }, []);

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Finish</h1>
      <p className="mb-6">Congratulations! Your benefit database is built.</p>

      <h2 className="text-2xl font-semibold mt-6 mb-4">Providers</h2>
      {providersData.length > 0 ? (
        <ul className="space-y-4">
          {providersData.map((provider: { name: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; documents: any[]; }, index: Key | null | undefined) => (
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

      <h2 className="text-2xl font-semibold mt-6 mb-4">FAQs</h2>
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
    </div>
  );
}