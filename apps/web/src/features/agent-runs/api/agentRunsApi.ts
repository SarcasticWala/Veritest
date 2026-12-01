import type { AgentRunDTO } from '@veritest/shared-types';
import { baseApi } from '../../../app/api/baseApi';

export interface CreateAgentRunBody {
  projectId: string;
  initiatedBy: string;
  agentId: string;
  agentVersion: string;
  input: Record<string, unknown>;
  idempotencyKey: string;
}

export const agentRunsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listAgentRuns: build.query<AgentRunDTO[], { projectId?: string } | void>({
      query: (params) => ({ url: '/agent-runs', params: params ?? undefined }),
      providesTags: (result) =>
        result ? [...result.map((r) => ({ type: 'AgentRun' as const, id: r.id })), 'AgentRun'] : ['AgentRun'],
    }),
    createAgentRun: build.mutation<AgentRunDTO, CreateAgentRunBody>({
      query: (body) => ({ url: '/agent-runs', method: 'POST', body }),
      invalidatesTags: ['AgentRun'],
    }),
  }),
  overrideExisting: false,
});

export const { useListAgentRunsQuery, useCreateAgentRunMutation } = agentRunsApi;
