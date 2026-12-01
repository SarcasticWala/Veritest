import { Module } from '@nestjs/common';
import { AgentsController } from './presentation/agents.controller';
import { CreateAgentUseCase } from './application/use-cases/create-agent.use-case';
import { UpdateAgentUseCase } from './application/use-cases/update-agent.use-case';
import { GetAgentUseCase } from './application/use-cases/get-agent.use-case';
import { ListAgentsUseCase } from './application/use-cases/list-agents.use-case';
import { AGENT_DEFINITION_REPOSITORY } from './domain/repositories/agent-definition.repository';
import { PrismaAgentDefinitionRepository } from './infrastructure/persistence/agents.repository';

@Module({
  controllers: [AgentsController],
  providers: [
    CreateAgentUseCase,
    UpdateAgentUseCase,
    GetAgentUseCase,
    ListAgentsUseCase,
    { provide: AGENT_DEFINITION_REPOSITORY, useClass: PrismaAgentDefinitionRepository },
  ],
  exports: [AGENT_DEFINITION_REPOSITORY],
})
export class AgentsModule {}
