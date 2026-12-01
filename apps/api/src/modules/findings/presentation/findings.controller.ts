import { Body, Controller, Get, Param, Patch, Query } from '@nestjs/common';
import { GetFindingUseCase } from '../application/use-cases/get-finding.use-case';
import { ListFindingsUseCase } from '../application/use-cases/list-findings.use-case';
import { ReviewFindingUseCase } from '../application/use-cases/review-finding.use-case';
import { reviewFindingDtoSchema } from './findings.dto';
import { FindingResponse } from './findings.response';

@Controller('findings')
export class FindingsController {
  constructor(
    private readonly listFindings: ListFindingsUseCase,
    private readonly getFinding: GetFindingUseCase,
    private readonly reviewFinding: ReviewFindingUseCase,
  ) {}

  @Get()
  async list(@Query('runId') runId?: string, @Query('category') category?: string): Promise<FindingResponse[]> {
    const findings = await this.listFindings.execute({ runId, category });
    return findings.map(FindingResponse.fromDomain);
  }

  @Get(':id')
  async get(@Param('id') id: string): Promise<FindingResponse> {
    const finding = await this.getFinding.execute(id);
    return FindingResponse.fromDomain(finding);
  }

  @Patch(':id/review')
  async review(@Param('id') id: string, @Body() body: unknown): Promise<FindingResponse> {
    const input = reviewFindingDtoSchema.parse(body);
    const finding = await this.reviewFinding.execute(id, input);
    return FindingResponse.fromDomain(finding);
  }
}
