import { Body, Controller, Get, Param, Patch, Post, Query } from '@nestjs/common';
import { CreateAgentUseCase } from '../application/use-cases/create-agent.use-case';
import { UpdateAgentUseCase } from '../application/use-cases/update-agent.use-case';
import { GetAgentUseCase } from '../application/use-cases/get-agent.use-case';
import { ListAgentsUseCase } from '../application/use-cases/list-agents.use-case';
import { createAgentDtoSchema, updateAgentDtoSchema } from './agents.dto';
import { AgentResponse } from './agents.response';
import { AgentDomainName, AgentWave } from '../domain/entities/agent-definition.entity';

/**
 * Reference Clean Architecture module (TRD Section 3 / Section 10 correction): presentation here only
 * parses/validates input and renders output — all behavior lives in application/domain. The other 14
 * backend modules mirror this shape with lighter stubs; this is the one to copy from.
 */
@Controller('agents')
export class AgentsController {
  constructor(
    private readonly createAgent: CreateAgentUseCase,
    private readonly updateAgent: UpdateAgentUseCase,
    private readonly getAgent: GetAgentUseCase,
    private readonly listAgents: ListAgentsUseCase,
  ) {}

  @Get()
  async list(
    @Query('domain') domain?: AgentDomainName,
    @Query('wave') wave?: AgentWave,
    @Query('enabledOnly') enabledOnly?: string,
  ): Promise<AgentResponse[]> {
    const agents = await this.listAgents.execute({ domain, wave, enabledOnly: enabledOnly === 'true' });
    return agents.map(AgentResponse.fromDomain);
  }

  @Get(':id')
  async get(@Param('id') id: string): Promise<AgentResponse> {
    const agent = await this.getAgent.execute(id);
    return AgentResponse.fromDomain(agent);
  }

  @Post()
  async create(@Body() body: unknown): Promise<AgentResponse> {
    const input = createAgentDtoSchema.parse(body);
    const agent = await this.createAgent.execute(input);
    return AgentResponse.fromDomain(agent);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() body: unknown): Promise<AgentResponse> {
    const input = updateAgentDtoSchema.parse(body);
    const agent = await this.updateAgent.execute(id, input);
    return AgentResponse.fromDomain(agent);
  }
}
