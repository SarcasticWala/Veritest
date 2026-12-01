import { Module } from '@nestjs/common';
import { AgentsModule } from '../agents';
import { AgentRunsController } from './presentation/agent-runs.controller';
import { CreateAgentRunUseCase } from './application/use-cases/create-agent-run.use-case';
import { GetAgentRunUseCase } from './application/use-cases/get-agent-run.use-case';
import { ListAgentRunsUseCase } from './application/use-cases/list-agent-runs.use-case';
import { AGENTRUNS_REPOSITORY } from './domain/repositories/agent-runs.repository';
import { PrismaAgentRunsRepository } from './infrastructure/persistence/agent-runs.repository';
import { agentRunQueueProvider } from './infrastructure/queue/agent-run.queue';

@Module({
  imports: [AgentsModule],
  controllers: [AgentRunsController],
  providers: [
    CreateAgentRunUseCase,
    GetAgentRunUseCase,
    ListAgentRunsUseCase,
    agentRunQueueProvider,
    { provide: AGENTRUNS_REPOSITORY, useClass: PrismaAgentRunsRepository },
  ],
  exports: [AGENTRUNS_REPOSITORY],
})
export class AgentRunsModule {}
