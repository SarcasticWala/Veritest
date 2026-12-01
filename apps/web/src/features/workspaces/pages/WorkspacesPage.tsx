import { ComingSoonPage } from '@/shared/components/ComingSoonPage';

export function WorkspacesPage(): JSX.Element {
  return (
    <ComingSoonPage
      title="Workspaces"
      description="The top-level tenant boundary: each workspace holds its own projects, members, and policy configuration (TRD Section 4)."
      wave="MVP — not yet built"
      planned={[
        'List and switch between workspaces, with the active one reflected in the top bar',
        'Workspace member list with role (RBAC) and status',
        'Policy configuration: data retention, model provider defaults, approval requirements',
        'Audit event feed scoped to the workspace',
      ]}
    />
  );
}
