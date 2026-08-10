import React from 'react';
import { AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'info' | 'success' | 'warning' | 'danger';
  title?: string;
}

export const Alert = ({ className, variant = 'info', title, children, ...props }: AlertProps) => {
  const base = 'flex gap-3 p-4 rounded-xl border text-sm leading-relaxed';
  const variants = {
    info: 'bg-slate-900/90 border-slate-800 text-slate-200 icon-info',
    success: 'bg-emerald-950/40 border-emerald-800/60 text-emerald-200',
    warning: 'bg-amber-950/40 border-amber-800/60 text-amber-200',
    danger: 'bg-red-950/40 border-red-800/60 text-red-200',
  };

  const icons = {
    info: <Info className="w-5 h-5 text-[#00F0FF] shrink-0 mt-0.5" />,
    success: <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />,
    warning: <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />,
    danger: <XCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />,
  };

  return (
    <div className={cn(base, variants[variant], className)} role="alert" {...props}>
      {icons[variant]}
      <div className="flex flex-col gap-0.5">
        {title && <span className="font-semibold text-white">{title}</span>}
        <div>{children}</div>
      </div>
    </div>
  );
};
