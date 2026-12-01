import { ComingSoonPage } from '@/shared/components/ComingSoonPage';

export function SettingsPage(): JSX.Element {
  return (
    <ComingSoonPage
      title="Admin"
      description="Workspace administration: members and roles, agent enablement per project, and audit trail access."
      wave="MVP — not yet built"
      planned={[
        'Member list with role management (RBAC)',
        'Per-project agent enablement — gated behind each capability’s AI evaluation (see Agent Library)',
        'Full audit event log for the workspace',
      ]}
    />
  );
}
