// Re-exported from the shared validation package, which already owns this shape (single source
// of truth for the finding-review request contract across api/web/worker).
export { reviewFindingRequestSchema as reviewFindingDtoSchema } from '@veritest/validation';
export type { ReviewFindingRequestInput as ReviewFindingDto } from '@veritest/validation';
