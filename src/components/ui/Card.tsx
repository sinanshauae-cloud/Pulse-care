import React from 'react';
import { cn } from '@/lib/utils/cn';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'glass' | 'solid' | 'interactive';
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'glass', children, ...props }, ref) => {
    const base = 'rounded-xl border transition-all duration-300 overflow-hidden';
    const variants = {
      glass: 'bg-slate-900/70 backdrop-blur-md border-slate-800/80 text-slate-100 shadow-xl',
      solid: 'bg-[#0F172A] border-slate-800 text-slate-100 shadow-md',
      interactive:
        'bg-slate-900/80 backdrop-blur-md border-slate-800 text-slate-100 shadow-lg hover:border-[#00F0FF]/40 hover:shadow-[0_8px_30px_rgb(0,240,255,0.12)] hover:-translate-y-1',
    };

    return (
      <div ref={ref} className={cn(base, variants[variant], className)} {...props}>
        {children}
      </div>
    );
  }
);
Card.displayName = 'Card';

export const CardHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('p-6 pb-4 flex flex-col space-y-1.5', className)} {...props} />
);

export const CardTitle = ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
  <h3 className={cn('text-xl font-bold tracking-tight text-white', className)} {...props} />
);

export const CardDescription = ({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
  <p className={cn('text-sm text-slate-400 leading-relaxed', className)} {...props} />
);

export const CardContent = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('p-6 pt-0', className)} {...props} />
);

export const CardFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('p-6 pt-0 flex items-center', className)} {...props} />
);
