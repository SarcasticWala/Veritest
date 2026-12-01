import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** shadcn/ui's standard class-merging helper — kept hand-rolled here; run `npx shadcn@latest init`
 * yourself when ready to pull in the full generated component set (not done in this scaffold,
 * since that CLI is interactive). */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
