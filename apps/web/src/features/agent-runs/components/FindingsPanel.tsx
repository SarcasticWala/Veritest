import { Button } from '@/components/ui/button';
import { ReviewMark } from '@/shared/components/StatusMark';
import { useListFindingsQuery, useReviewFindingMutation } from '../api/findingsApi';

const ACTIONABLE_STATUSES = new Set(['draft', 'edited']);

export function FindingsPanel({ runId }: { runId: string }): JSX.Element {
  const { data: findings = [], isLoading } = useListFindingsQuery({ runId });
  const [reviewFinding, { isLoading: isReviewing }] = useReviewFindingMutation();

  if (isLoading) return <p className="text-xs text-muted-foreground">Loading findings…</p>;
  if (findings.length === 0) return <p className="text-xs text-muted-foreground">No findings for this run yet.</p>;

  return (
    <ul className="space-y-3">
      {findings.map((finding) => {
        const actionable = ACTIONABLE_STATUSES.has(finding.reviewStatus);
        return (
          <li key={finding.findingId} className="border border-border bg-card p-4">
            <div className="flex items-start justify-between gap-6">
              <div className="min-w-0">
                <div className="flex items-center gap-3 text-xs font-medium tracking-wide text-muted-foreground uppercase">
                  <span>{finding.category}</span>
                  {finding.severity && <span className="text-destructive">{finding.severity}</span>}
                  {typeof finding.confidence === 'number' && (
                    <span className="font-mono normal-case">confidence {Math.round(finding.confidence * 100)}%</span>
                  )}
                </div>
                <p className="mt-2 text-sm text-foreground">{finding.description}</p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-3">
                <ReviewMark status={finding.reviewStatus as never} />
                {actionable && (
                  // Destructive-action isolation (donated discipline): Reject sits far enough
                  // from Approve that a hurried click cannot land on the wrong one.
                  <div className="flex items-center gap-8">
                    <Button
                      size="sm"
                      disabled={isReviewing}
                      onClick={() => reviewFinding({ id: finding.findingId, body: { reviewStatus: 'approved' } })}
                    >
                      Approve
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      disabled={isReviewing}
                      onClick={() => reviewFinding({ id: finding.findingId, body: { reviewStatus: 'rejected' } })}
                    >
                      Reject
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
