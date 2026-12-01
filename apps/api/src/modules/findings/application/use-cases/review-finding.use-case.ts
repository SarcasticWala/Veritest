import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Finding } from '../../domain/entities/finding.entity';
import { FINDINGS_REPOSITORY, FindingsRepository } from '../../domain/repositories/findings.repository';
import { assertValidTransition } from '../../domain/rules/review-transition.rules';
import { ReviewFindingInput } from '../interfaces/finding.dto';

@Injectable()
export class ReviewFindingUseCase {
  constructor(@Inject(FINDINGS_REPOSITORY) private readonly repo: FindingsRepository) {}

  async execute(id: string, input: ReviewFindingInput): Promise<Finding> {
    const existing = await this.repo.findById(id);
    if (!existing) throw new NotFoundException(`Finding ${id} not found`);

    assertValidTransition(existing.reviewStatus, input.reviewStatus);

    return this.repo.updateReviewStatus(id, {
      reviewStatus: input.reviewStatus,
      description: input.editedDescription,
      severity: input.editedSeverity,
    });
  }
}
