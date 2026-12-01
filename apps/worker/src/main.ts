import { Worker } from 'bullmq';
import { createLogger } from '@veritest/observability';
import { connection } from './queues';
import { processAgentRun } from './processors/agent-run.processor';

const logger = createLogger('veritest-worker');

const worker = new Worker('agent-run', processAgentRun, { connection, concurrency: 5 });

worker.on('completed', (job) => logger.info({ jobId: job.id }, 'agent-run job completed'));
worker.on('failed', (job, err) => logger.error({ jobId: job?.id, err }, 'agent-run job failed'));

logger.info('Veritest worker started, listening on queue "agent-run"');
