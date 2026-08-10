import React from 'react';
import { cn } from '@/lib/utils/cn';

export const Skeleton = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn('animate-pulse rounded-md bg-slate-800/60', className)} {...props} />
);
