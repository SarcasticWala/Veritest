import { ComingSoonPage } from '@/shared/components/ComingSoonPage';

export function RegressionReleasePage(): JSX.Element {
  return (
    <ComingSoonPage
      title="Regression & Release"
      description="Regression Test Selection and Release Quality Analysis — reducing the full regression suite to the tests a change actually risks, and summarizing release readiness from execution + defect data."
      wave="Phase 2"
      planned={[
        'Regression Test Selection: scope a run to the tests a given change affects',
        'Release Quality Analysis: a readiness summary from open defects, flaky tests, and recent failures',
        'Not in the current MVP wave — the BRD proposes this as a likely first Phase 2 capability',
      ]}
    />
  );
}
