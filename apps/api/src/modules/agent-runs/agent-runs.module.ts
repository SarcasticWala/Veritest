// @generated-by scaffold-modules.mjs
import { Module } from '@nestjs/common';
import { AgentRunsController } from './presentation/agent-runs.controller';
import { AgentRunsService } from './application/services/agent-runs.service';
import { AGENTRUNS_REPOSITORY } from './domain/repositories/agent-runs.repository';
import { PrismaAgentRunsRepository } from './infrastructure/persistence/agent-runs.repository';

@Module({
  controllers: [AgentRunsController],
  providers: [AgentRunsService, { provide: AGENTRUNS_REPOSITORY, useClass: PrismaAgentRunsRepository }],
  exports: [AGENTRUNS_REPOSITORY],
})
export class AgentRunsModule {}
