interface ComingSoonPageProps {
  title: string;
  description: string;
  wave: 'MVP — not yet built' | 'Phase 2' | 'Phase 3 / Specialist';
  planned: string[];
}

/**
 * Honest placeholder for a screen whose backend module doesn't exist yet. Matches the Agent
 * Library's own "disabled" treatment: legible catalogue growth is a product principle, not a
 * failure state to hide.
 */
export function ComingSoonPage({ title, description, wave, planned }: ComingSoonPageProps): JSX.Element {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-semibold text-foreground">{title}</h1>
          <span className="border border-border px-1.5 py-0.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            {wave}
          </span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      </div>

      <div className="border border-border bg-card p-5">
        <h2 className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
          Planned for this screen
        </h2>
        <ul className="mt-3 space-y-2">
          {planned.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-foreground">
              <span className="mt-1.5 size-1.5 shrink-0 bg-muted-foreground" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
