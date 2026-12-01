import type { TestCaseDTO } from '@veritest/shared-types';
import { baseApi } from '../../../app/api/baseApi';

export interface ReviewTestCaseBody {
  status: 'approved' | 'rejected' | 'edited';
}

export const testCasesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listTestCases: build.query<TestCaseDTO[], { projectId?: string; requirementId?: string } | void>({
      query: (params) => ({ url: '/test-cases', params: params ?? undefined }),
      providesTags: (result) =>
        result ? [...result.map((tc) => ({ type: 'TestCase' as const, id: tc.id })), 'TestCase'] : ['TestCase'],
    }),
    reviewTestCase: build.mutation<TestCaseDTO, { id: string; body: ReviewTestCaseBody }>({
      query: ({ id, body }) => ({ url: `/test-cases/${id}/review`, method: 'PATCH', body }),
      invalidatesTags: (_result, _error, { id }) => [{ type: 'TestCase', id }, 'TestCase'],
    }),
  }),
  overrideExisting: false,
});

export const { useListTestCasesQuery, useReviewTestCaseMutation } = testCasesApi;
