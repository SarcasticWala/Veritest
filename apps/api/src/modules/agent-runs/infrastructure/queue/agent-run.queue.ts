import { Provider } from '@nestjs/common';
import { Queue } from 'bullmq';
import IORedis from 'ioredis';
import type { AgentRunJobData } from '@veritest/agent-runtime';

export const AGENT_RUN_QUEUE = Symbol('AGENT_RUN_QUEUE');

/** Same queue name apps/worker/src/queues.ts consumes — producer lives here, consumer there. */
export const agentRunQueueProvider: Provider = {
  provide: AGENT_RUN_QUEUE,
  useFactory: (): Queue<AgentRunJobData> => {
    const connection = new IORedis(process.env.REDIS_URL ?? 'redis://localhost:6379', {
      maxRetriesPerRequest: null,
    });
    return new Queue<AgentRunJobData>('agent-run', { connection });
  },
};
