'use client';
import { ReactNode } from 'react';
import { clsx } from 'clsx';

interface BadgeProps {
  children: ReactNode;
  variant?: 'purple' | 'pink' | 'green' | 'gold' | 'blue';
  className?: string;
}

export function Badge({ children, variant = 'purple', className }: BadgeProps) {
  const variants = {
    purple: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
    pink: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
    green: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    gold: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    blue: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  };

  return (
    <span className={clsx(
      'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border tracking-wide uppercase',
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
}
