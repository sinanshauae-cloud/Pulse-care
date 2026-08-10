'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export interface AccordionItemProps {
  id: string;
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export const AccordionItem = ({ title, children, defaultOpen = false }: AccordionItemProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-slate-800/80 py-4 last:border-b-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left focus:outline-none group"
        aria-expanded={isOpen}
      >
        <span className="text-base font-semibold text-slate-100 group-hover:text-[#00F0FF] transition-colors">
          {title}
        </span>
        <ChevronDown
          className={cn(
            'w-5 h-5 text-slate-400 group-hover:text-[#00F0FF] transition-transform duration-200',
            isOpen && 'transform rotate-180'
          )}
        />
      </button>
      {isOpen && (
        <div className="mt-3 text-sm text-slate-400 leading-relaxed animate-in fade-in duration-200">
          {children}
        </div>
      )}
    </div>
  );
};

export const Accordion = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn('w-full divide-y divide-slate-800/80', className)}>{children}</div>
);
