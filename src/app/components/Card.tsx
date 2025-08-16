'use client';

import { ReactNode } from 'react';

interface CardProps {
  title?: string;
  children: ReactNode;
}

export default function Card({ title, children }: CardProps) {
  return (
    <div className="border rounded-lg p-4 bg-white shadow-md mb-4 flex flex-col flex-1">
      {title && <h3 className="text-lg font-medium mb-2">{title}</h3>}
      <div className="text-gray-600">{children}</div>
    </div>
  );
}