import { ReviewStatus } from '../../domain/entities/finding.entity';

export interface ReviewFindingInput {
  reviewStatus: ReviewStatus;
  editedDescription?: string;
  editedSeverity?: string;
}
