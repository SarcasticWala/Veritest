import type { RequirementDTO } from '@veritest/shared-types';
import { baseApi } from '../../../app/api/baseApi';

export interface CreateRequirementBody {
  projectId: string;
  externalKey?: string;
  title: string;
  description: string;
  acceptanceCriteria?: string;
  status?: string;
}

export const requirementsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listRequirements: build.query<RequirementDTO[], { projectId: string }>({
      query: ({ projectId }) => ({ url: '/requirements', params: { projectId } }),
      providesTags: (result) =>
        result ? [...result.map((r) => ({ type: 'Requirement' as const, id: r.id })), 'Requirement'] : ['Requirement'],
    }),
    createRequirement: build.mutation<RequirementDTO, CreateRequirementBody>({
      query: (body) => ({ url: '/requirements', method: 'POST', body }),
      invalidatesTags: ['Requirement'],
    }),
  }),
  overrideExisting: false,
});

export const { useListRequirementsQuery, useCreateRequirementMutation } = requirementsApi;
