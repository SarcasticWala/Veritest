import { ComingSoonPage } from '@/shared/components/ComingSoonPage';

export function DefectsPage(): JSX.Element {
  return (
    <ComingSoonPage
      title="Defects"
      description="Defect Drafting (MVP capability #6): the agent turns a failure or finding into a structured defect draft — reproduction steps, expected vs. actual, severity suggestion — for a human to approve before it reaches Jira."
      wave="MVP — not yet built"
      planned={[
        'Defect draft list with status (draft / approved) and linked source run',
        'Edit a draft before approving it',
        'Send an approved draft to Jira only after explicit confirmation (TRD Section 6: no unsupervised external writes)',
      ]}
    />
  );
}
