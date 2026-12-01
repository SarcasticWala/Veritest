import { Queue } from 'bullmq';
import IORedis from 'ioredis';

export const connection = new IORedis(process.env.REDIS_URL ?? 'redis://localhost:6379', {
  maxRetriesPerRequest: null,
});

/** One queue for agent-run execution; every one of the 44 catalogued agents enqueues onto this
 * same queue (TRD Section 2/3) — the agent key/version travels in the job payload, not the queue name. */
export const agentRunQueue = new Queue('agent-run', { connection });
