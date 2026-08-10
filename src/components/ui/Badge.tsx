import React from 'react';
import { cn } from '@/lib/utils/cn';

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'cyan' | 'emerald' | 'amber' | 'coral' | 'outline' | 'slate';
}

export const Badge = ({ className, variant = 'cyan', children, ...props }: BadgeProps) => {
  const base = 'inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide uppercase transition-colors';
  const variants = {
    cyan: 'bg-[#00F0FF]/15 text-[#00F0FF] border border-[#00F0FF]/30',
    emerald: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
    amber: 'bg-amber-500/15 text-amber-400 border border-amber-500/30',
    coral: 'bg-red-500/15 text-red-400 border border-red-500/30',
    outline: 'border border-slate-700 text-slate-300',
    slate: 'bg-slate-800 text-slate-300 border border-slate-700',
  };

  return (
    <div className={cn(base, variants[variant], className)} {...props}>
      {children}
    </div>
  );
};
