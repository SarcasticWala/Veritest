import { AgentDefinition } from '../../../agents/domain/entities/agent-definition.entity';

/** TRD Section 2: a run can only be submitted against an agent that is enabled and whose version matches. */
export function assertRunnable(definition: AgentDefinition, requestedVersion: string): void {
  if (!definition.enabled) {
    throw new Error(`Agent "${definition.key}" is not enabled.`);
  }
  if (definition.version !== requestedVersion) {
    throw new Error(
      `Agent "${definition.key}" version mismatch: requested ${requestedVersion}, current ${definition.version}.`,
    );
  }
}
