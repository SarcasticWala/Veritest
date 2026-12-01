import { ComingSoonPage } from '@/shared/components/ComingSoonPage';

export function ApiWorkspacePage(): JSX.Element {
  return (
    <ComingSoonPage
      title="API Workspace"
      description="Upload or connect an OpenAPI spec and run the API Contract Analysis agent (MVP capability #3) against it — findings share the same Finding table and review flow as Requirements."
      wave="MVP — not yet built"
      planned={[
        'OpenAPI spec upload and version history',
        'Contract findings (breaking changes, missing error responses, schema drift) with the same approve/reject/edit review as Requirements',
        'Endpoint-by-endpoint coverage view',
      ]}
    />
  );
}
