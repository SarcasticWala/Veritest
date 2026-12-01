import { ComingSoonPage } from '@/shared/components/ComingSoonPage';

export function IntegrationsPage(): JSX.Element {
  return (
    <ComingSoonPage
      title="Integrations"
      description="Jira, Git, and CI connectors (packages/integrations) — read-first, with every write action requiring explicit confirmation at the API layer (TRD Section 6)."
      wave="MVP — not yet built"
      planned={[
        'Connect Jira, GitHub/GitLab, and a CI provider per workspace',
        'Connection status and last-synced time per integration',
        'Scoped credentials, stored only as an encrypted secret reference — never inline',
      ]}
    />
  );
}
