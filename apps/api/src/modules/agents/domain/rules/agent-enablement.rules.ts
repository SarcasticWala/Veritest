import { AgentDefinition } from '../entities/agent-definition.entity';

/** BRD Section 8 / TRD Section 6: no capability is enabled without passing its evaluation gate. */
export function assertCanEnable(agent: AgentDefinition, hasPassedEvaluation: boolean): void {
  if (!agent.canBeEnabled(hasPassedEvaluation)) {
    throw new Error(`Agent "${agent.key}" cannot be enabled until it passes its AI evaluation gate.`);
  }
}
