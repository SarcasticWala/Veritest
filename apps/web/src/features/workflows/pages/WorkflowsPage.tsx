import { ComingSoonPage } from '@/shared/components/ComingSoonPage';

export function WorkflowsPage(): JSX.Element {
  return (
    <ComingSoonPage
      title="Workflows"
      description="Chain agents into a repeatable, auditable process — e.g. Story-to-Test: Requirement Review → Test Case Generation, with an approval gate between steps (PRD Section 4)."
      wave="MVP — not yet built"
      planned={[
        'A workflow builder: ordered agent steps plus approval gates, stored as a WorkflowDefinition',
        'Run a whole workflow and track each step’s status alongside its individual agent runs',
        'The 5 MVP workflows: Story-to-Test, API contract review, automation code review, failure/flaky analysis, defect drafting',
      ]}
    />
  );
}
