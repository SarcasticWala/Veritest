import * as React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
}

/** Minimal shared button; replace with shadcn/ui's generated component once `npx shadcn@latest init` is run. */
export const Button: React.FC<ButtonProps> = ({ variant = 'primary', className, ...props }) => {
  const base = 'inline-flex items-center justify-center rounded-md px-3 py-2 text-sm font-medium transition-colors';
  const styles =
    variant === 'primary'
      ? 'bg-slate-900 text-white hover:bg-slate-700'
      : 'bg-slate-100 text-slate-900 hover:bg-slate-200';
  return <button className={`${base} ${styles} ${className ?? ''}`} {...props} />;
};
