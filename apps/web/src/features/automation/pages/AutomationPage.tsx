import { ComingSoonPage } from '@/shared/components/ComingSoonPage';

export function AutomationPage(): JSX.Element {
  return (
    <ComingSoonPage
      title="Automation"
      description="Automation Code Review (MVP capability #4): the agent reviews Playwright/Selenium/Cypress test code for flakiness risk, anti-patterns, and missing assertions."
      wave="MVP — not yet built"
      planned={[
        'Upload or connect a test-code repository/diff for review',
        'Code findings reviewed through the same Finding table as every other agent',
        'Flakiness-risk and missing-assertion categories specific to automation code',
      ]}
    />
  );
}
