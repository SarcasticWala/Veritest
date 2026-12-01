import { cn } from '@/lib/utils';

export type MarkShape = 'outline' | 'filled' | 'struck' | 'bracketed' | 'dashed';

export interface StatusMarkConfig {
  label: string;
  shape: MarkShape;
  colorClassName: string;
}

/**
 * The signature move of this design system: every status in the app — a Finding's review state
 * or an AgentRun's lifecycle state — renders as a printed mark, never just a color chip.
 * Shapes carry meaning across both status families: outline = not yet decided, filled = resolved
 * positively, struck = resolved negatively / stopped, bracketed = actively in motion or needing
 * attention, dashed = no longer current.
 */
export const REVIEW_STATUS_CONFIG: Record<string, StatusMarkConfig> = {
  draft: { label: 'Draft', shape: 'outline', colorClassName: 'text-foreground' },
  approved: { label: 'Approved', shape: 'filled', colorClassName: 'text-success' },
  rejected: { label: 'Rejected', shape: 'struck', colorClassName: 'text-destructive' },
  edited: { label: 'Edited', shape: 'bracketed', colorClassName: 'text-running' },
  superseded: { label: 'Superseded', shape: 'dashed', colorClassName: 'text-muted-foreground' },
};

export const RUN_STATUS_CONFIG: Record<string, StatusMarkConfig> = {
  queued: { label: 'Queued', shape: 'outline', colorClassName: 'text-foreground' },
  running: { label: 'Running', shape: 'bracketed', colorClassName: 'text-running' },
  needs_review: { label: 'Needs review', shape: 'bracketed', colorClassName: 'text-running' },
  succeeded: { label: 'Succeeded', shape: 'filled', colorClassName: 'text-success' },
  failed: { label: 'Failed', shape: 'struck', colorClassName: 'text-destructive' },
  cancelled: { label: 'Cancelled', shape: 'struck', colorClassName: 'text-destructive' },
};

/** Pipeline-node states (not yet reached / in progress / done / failed) share the same mark
 * language as review and run status — one visual grammar for every status in the app. */
export const PIPELINE_NODE_CONFIG: Record<string, StatusMarkConfig> = {
  pending: { label: '', shape: 'outline', colorClassName: 'text-muted-foreground' },
  active: { label: '', shape: 'bracketed', colorClassName: 'text-running' },
  done: { label: '', shape: 'filled', colorClassName: 'text-success' },
  failed: { label: '', shape: 'struck', colorClassName: 'text-destructive' },
};

/** The bare glyph, with no label or pill chrome — for contexts (like pipeline nodes) that lay
 * out their own per-item label rather than the fixed per-state label a StatusMark pill carries. */
export function StatusGlyph({ shape, className }: { shape: MarkShape; className?: string }) {
  const common = { width: 10, height: 10, viewBox: '0 0 10 10', 'aria-hidden': true, className } as const;

  switch (shape) {
    case 'outline':
      return (
        <svg {...common}>
          <rect x="1" y="1" width="8" height="8" fill="none" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'filled':
      return (
        <svg {...common}>
          <rect x="1" y="1" width="8" height="8" fill="currentColor" />
        </svg>
      );
    case 'struck':
      return (
        <svg {...common}>
          <rect x="1" y="1" width="8" height="8" fill="none" stroke="currentColor" strokeWidth="1.25" />
          <line x1="1" y1="9" x2="9" y2="1" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'bracketed':
      return (
        <svg {...common}>
          <rect x="2.5" y="1" width="5" height="8" fill="none" stroke="currentColor" strokeWidth="1.25" />
          <path d="M1 1 H2.5 M1 1 V9 M1 9 H2.5" fill="none" stroke="currentColor" strokeWidth="1.25" />
          <path d="M9 1 H7.5 M9 1 V9 M9 9 H7.5" fill="none" stroke="currentColor" strokeWidth="1.25" />
        </svg>
      );
    case 'dashed':
      return (
        <svg {...common}>
          <rect
            x="1"
            y="1"
            width="8"
            height="8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeDasharray="1.5 1.5"
          />
        </svg>
      );
  }
}

export function StatusMark({
  config,
  status,
  className,
}: {
  config: Record<string, StatusMarkConfig>;
  status: string;
  className?: string;
}) {
  const entry = config[status] ?? { label: status, shape: 'outline' as const, colorClassName: 'text-foreground' };
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 border border-border px-1.5 py-0.5 text-xs font-medium tracking-wide uppercase',
        entry.shape === 'dashed' && 'opacity-60',
        entry.colorClassName,
        className,
      )}
    >
      <StatusGlyph shape={entry.shape} />
      {entry.label}
    </span>
  );
}

export function ReviewMark({ status, className }: { status: string; className?: string }) {
  return <StatusMark config={REVIEW_STATUS_CONFIG} status={status} className={className} />;
}

export function RunStatusMark({ status, className }: { status: string; className?: string }) {
  return <StatusMark config={RUN_STATUS_CONFIG} status={status} className={className} />;
}
