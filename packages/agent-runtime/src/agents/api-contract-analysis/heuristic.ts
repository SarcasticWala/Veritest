import { ApiContractAnalysisInput, ApiContractAnalysisOutput, ApiContractFinding } from './types';

// Deterministic, rule-based OpenAPI contract review (same user decision as the other agents: no
// real model call needed to demo the orchestration pipeline). Structural checks against the
// current spec, plus a diff against a previous version when one is supplied.
const MUTATING_METHODS = new Set(['post', 'put', 'patch', 'delete']);
const HTTP_METHODS = new Set(['get', 'post', 'put', 'patch', 'delete', 'options', 'head', 'trace']);

type JsonObject = Record<string, unknown>;

function asObject(value: unknown): JsonObject | undefined {
  return value && typeof value === 'object' && !Array.isArray(value) ? (value as JsonObject) : undefined;
}

function operations(spec: JsonObject): Array<{ path: string; method: string; operation: JsonObject }> {
  const paths = asObject(spec.paths) ?? {};
  const result: Array<{ path: string; method: string; operation: JsonObject }> = [];
  for (const [path, pathItem] of Object.entries(paths)) {
    const pathObj = asObject(pathItem);
    if (!pathObj) continue;
    for (const [method, operation] of Object.entries(pathObj)) {
      if (!HTTP_METHODS.has(method.toLowerCase())) continue;
      const operationObj = asObject(operation);
      if (operationObj) result.push({ path, method, operation: operationObj });
    }
  }
  return result;
}

function requiredParamNames(operation: JsonObject): Set<string> {
  const params = Array.isArray(operation.parameters) ? (operation.parameters as unknown[]) : [];
  const names = new Set<string>();
  for (const param of params) {
    const paramObj = asObject(param);
    if (paramObj && paramObj.required === true && typeof paramObj.name === 'string') {
      names.add(paramObj.name);
    }
  }
  return names;
}

function responseSchemaProperties(operation: JsonObject, status: string): Set<string> {
  const responses = asObject(operation.responses);
  const response = responses ? asObject(responses[status]) : undefined;
  const content = response ? asObject(response.content) : undefined;
  const json = content ? asObject(content['application/json']) : undefined;
  const schema = json ? asObject(json.schema) : undefined;
  const properties = schema ? asObject(schema.properties) : undefined;
  return new Set(properties ? Object.keys(properties) : []);
}

export function analyzeApiContract(input: ApiContractAnalysisInput): ApiContractAnalysisOutput {
  const findings: ApiContractFinding[] = [];
  const specId = input.specTitle;

  const currentOps = operations(input.spec);
  const currentByKey = new Map(currentOps.map((op) => [`${op.method.toUpperCase()} ${op.path}`, op]));

  for (const { path, method, operation } of currentOps) {
    const locator = `paths.${path}.${method}`;
    const responses = asObject(operation.responses) ?? {};
    const hasErrorResponse = Object.keys(responses).some((status) => /^[45]/.test(status));
    if (!hasErrorResponse) {
      findings.push({
        category: 'missing_error_response',
        severity: 'medium',
        description: `${method.toUpperCase()} ${path} declares no 4xx/5xx response — error behavior is undocumented.`,
        confidence: 0.7,
        sourceRefs: [{ sourceId: specId, locator }],
      });
    }

    if (!operation.operationId) {
      findings.push({
        category: 'missing_operation_id',
        severity: 'low',
        description: `${method.toUpperCase()} ${path} has no operationId, making it harder to reference consistently across tooling and generated clients.`,
        confidence: 0.6,
        sourceRefs: [{ sourceId: specId, locator }],
      });
    }

    if (MUTATING_METHODS.has(method)) {
      const operationSecurity = Array.isArray(operation.security) ? operation.security : undefined;
      const specSecurity = Array.isArray(input.spec.security) ? input.spec.security : undefined;
      const hasSecurity = (operationSecurity && operationSecurity.length > 0) || (specSecurity && specSecurity.length > 0);
      if (!hasSecurity) {
        findings.push({
          category: 'missing_security',
          severity: 'medium',
          description: `${method.toUpperCase()} ${path} is a mutating operation with no security requirement declared.`,
          confidence: 0.6,
          sourceRefs: [{ sourceId: specId, locator }],
        });
      }
    }
  }

  if (input.previousSpec) {
    const previousOps = operations(input.previousSpec);

    for (const prevOp of previousOps) {
      const key = `${prevOp.method.toUpperCase()} ${prevOp.path}`;
      const locator = `paths.${prevOp.path}.${prevOp.method}`;
      const current = currentByKey.get(key);

      if (!current) {
        findings.push({
          category: 'breaking_change',
          severity: 'high',
          description: `${key} existed in the previous version and has been removed — this breaks any client still calling it.`,
          confidence: 0.9,
          sourceRefs: [{ sourceId: specId, locator }],
        });
        continue;
      }

      const prevRequired = requiredParamNames(prevOp.operation);
      const currentRequired = requiredParamNames(current.operation);
      for (const name of currentRequired) {
        if (!prevRequired.has(name)) {
          findings.push({
            category: 'breaking_change',
            severity: 'high',
            description: `${key} now requires parameter "${name}" that wasn't required before — existing clients that omit it will start failing.`,
            confidence: 0.85,
            sourceRefs: [{ sourceId: specId, locator }],
          });
        }
      }

      const prevFields = responseSchemaProperties(prevOp.operation, '200');
      const currentFields = responseSchemaProperties(current.operation, '200');
      for (const field of prevFields) {
        if (!currentFields.has(field)) {
          findings.push({
            category: 'schema_drift',
            severity: 'medium',
            description: `${key}'s 200 response no longer includes field "${field}", which was present in the previous version.`,
            confidence: 0.75,
            sourceRefs: [{ sourceId: specId, locator: `${locator}.responses.200` }],
          });
        }
      }
    }
  }

  const categories = Array.from(new Set(findings.map((f) => f.category)));
  const summary =
    findings.length === 0
      ? 'No issues detected across the analyzed operations.'
      : `Found ${findings.length} issue(s) across ${currentOps.length} operation(s): ${categories.join(', ')}.`;

  return { findings, summary };
}
