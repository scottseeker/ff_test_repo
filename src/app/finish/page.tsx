"use client";

import { useAppContext } from "../context/AppContext";
import { ReactElement, JSXElementConstructor, ReactNode, ReactPortal, Key } from "react";

export default function Finish() {
  const { providersData, faqsData } = useAppContext();

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Finish</h1>
      <p>Congratulations! Your benefit database is built.</p>
      <h2 className="text-2xl mt-4">Providers:</h2>
      <ul>
        {providersData.map((provider: { name: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; documents: string | any[]; }, index: Key | null | undefined) => (
          <li key={index}>
            {provider.name} - {provider.documents.length} documents
          </li>
        ))}
      </ul>
      <h2 className="text-2xl mt-4">FAQs:</h2>
      <ul>
        {faqsData.map((faq: { question: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; answer: string | number | bigint | boolean | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<string | number | bigint | boolean | ReactPortal | ReactElement<unknown, string | JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | null | undefined; }, index: Key | null | undefined) => (
          <li key={index}>
            <strong>Q:</strong> {faq.question} <br />
            <strong>A:</strong> {faq.answer}
          </li>
        ))}
      </ul>
    </div>
  );
}