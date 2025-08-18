'use client';

import { ReactNode } from 'react';

interface CardProps {
  title: string | ReactNode;
  children: ReactNode;
  className?: string;
}

export default function Card({ title, children, className = '' }: CardProps) {
  return (
    <div
      className={`border border-gray-500 p-4 mb-4 shadow-md ${className}`}
      style={{ border: '1px solid #6B7280', padding: '1rem', marginBottom: '1rem', boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)' }}
    >
      <h2 className="text-lg font-bold mb-2" style={{ fontSize: '1.125rem', fontWeight: '700', marginBottom: '0.5rem' }}>
        {title}
      </h2>
      {children}
    </div>
  );
}