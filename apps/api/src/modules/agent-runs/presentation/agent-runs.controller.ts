import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { CreateAgentRunUseCase } from '../application/use-cases/create-agent-run.use-case';
import { GetAgentRunUseCase } from '../application/use-cases/get-agent-run.use-case';
import { ListAgentRunsUseCase } from '../application/use-cases/list-agent-runs.use-case';
import { createAgentRunDtoSchema } from './agent-runs.dto';
import { AgentRunResponse } from './agent-runs.response';

@Controller('agent-runs')
export class AgentRunsController {
  constructor(
    private readonly createAgentRun: CreateAgentRunUseCase,
    private readonly getAgentRun: GetAgentRunUseCase,
    private readonly listAgentRuns: ListAgentRunsUseCase,
  ) {}

  @Get()
  async list(@Query('projectId') projectId?: string): Promise<AgentRunResponse[]> {
    const runs = await this.listAgentRuns.execute({ projectId });
    return runs.map(AgentRunResponse.fromDomain);
  }

  @Get(':id')
  async get(@Param('id') id: string): Promise<AgentRunResponse> {
    const run = await this.getAgentRun.execute(id);
    return AgentRunResponse.fromDomain(run);
  }

  @Post()
  async create(@Body() body: unknown): Promise<AgentRunResponse> {
    const input = createAgentRunDtoSchema.parse(body);
    const run = await this.createAgentRun.execute(input);
    return AgentRunResponse.fromDomain(run);
  }
}
