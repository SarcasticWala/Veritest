import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { CreateRequirementUseCase } from '../application/use-cases/create-requirement.use-case';
import { GetRequirementUseCase } from '../application/use-cases/get-requirement.use-case';
import { ListRequirementsUseCase } from '../application/use-cases/list-requirements.use-case';
import { createRequirementDtoSchema } from './requirements.dto';
import { RequirementResponse } from './requirements.response';

@Controller('requirements')
export class RequirementsController {
  constructor(
    private readonly createRequirement: CreateRequirementUseCase,
    private readonly getRequirement: GetRequirementUseCase,
    private readonly listRequirements: ListRequirementsUseCase,
  ) {}

  @Get()
  async list(@Query('projectId') projectId?: string): Promise<RequirementResponse[]> {
    const requirements = await this.listRequirements.execute({ projectId });
    return requirements.map(RequirementResponse.fromDomain);
  }

  @Get(':id')
  async get(@Param('id') id: string): Promise<RequirementResponse> {
    const requirement = await this.getRequirement.execute(id);
    return RequirementResponse.fromDomain(requirement);
  }

  @Post()
  async create(@Body() body: unknown): Promise<RequirementResponse> {
    const input = createRequirementDtoSchema.parse(body);
    const requirement = await this.createRequirement.execute(input);
    return RequirementResponse.fromDomain(requirement);
  }
}
