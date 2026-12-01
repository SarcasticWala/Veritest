import { ComingSoonPage } from '@/shared/components/ComingSoonPage';

export function ExecutionsPage(): JSX.Element {
  return (
    <ComingSoonPage
      title="Execution & Failures"
      description="Ingested test execution results, and the Failure/Flaky Test Analysis agent (MVP capability #5) that triages them against historical runs."
      wave="MVP — not yet built"
      planned={[
        'Execution run history by source system, build, and environment',
        'Per-test outcome, duration, and error signature',
        'Flaky-test detection using historical pass/fail patterns, with confidence and evidence',
      ]}
    />
  );
}
