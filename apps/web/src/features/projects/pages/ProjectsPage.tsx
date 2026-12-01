import { ComingSoonPage } from '@/shared/components/ComingSoonPage';

export function ProjectsPage(): JSX.Element {
  return (
    <ComingSoonPage
      title="Projects"
      description="A project is the shared-knowledge boundary within a workspace: its sources, requirements, test cases, and agent runs all live together (TRD Section 4)."
      wave="MVP — not yet built"
      planned={[
        'Create and list projects within the active workspace',
        'Project member list and per-project settings',
        'Source artifact count, requirement count, and recent activity per project',
        'A project switcher that scopes every other screen (Requirements, Agent Runs, …) to it',
      ]}
    />
  );
}
