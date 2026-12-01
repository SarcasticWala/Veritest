import { ComingSoonPage } from '@/shared/components/ComingSoonPage';

export function ReportsPage(): JSX.Element {
  return (
    <ComingSoonPage
      title="Reports"
      description="QA/Sprint Reporting: a cross-cutting summary over requirements coverage, test execution, defects, and agent usage — the analytics the PRD's 10 pilot metrics (activation, acceptance rate, time saved, …) are drawn from."
      wave="Phase 2"
      planned={[
        'Requirement-to-test coverage and review-acceptance rate',
        'Agent usage and correction-rate by capability',
        'Exportable sprint/release summaries',
      ]}
    />
  );
}
