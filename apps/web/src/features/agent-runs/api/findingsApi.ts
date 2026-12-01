import type { FindingDTO } from '@veritest/shared-types';
import { baseApi } from '../../../app/api/baseApi';

// Findings aren't their own top-level screen in the PRD's information architecture — they
// surface wherever a run's output is reviewed (here, inside the Agent Runs page), so this API
// module lives alongside agent-runs rather than as a standalone feature folder.
export interface FindingRow extends FindingDTO {
  runId: string;
  createdAt: string;
}

export interface ReviewFindingBody {
  reviewStatus: 'approved' | 'rejected' | 'edited';
  editedDescription?: string;
  editedSeverity?: string;
}

export const findingsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listFindings: build.query<FindingRow[], { runId?: string; category?: string } | void>({
      query: (params) => ({ url: '/findings', params: params ?? undefined }),
      providesTags: (result) =>
        result ? [...result.map((f) => ({ type: 'Finding' as const, id: f.findingId })), 'Finding'] : ['Finding'],
    }),
    reviewFinding: build.mutation<FindingRow, { id: string; body: ReviewFindingBody }>({
      query: ({ id, body }) => ({ url: `/findings/${id}/review`, method: 'PATCH', body }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Finding', id }, 'Finding'],
    }),
  }),
  overrideExisting: false,
});

export const { useListFindingsQuery, useReviewFindingMutation } = findingsApi;
