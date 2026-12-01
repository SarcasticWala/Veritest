import { baseApi } from '../../../app/api/baseApi';

export interface AgentDTO {
  id: string;
  key: string;
  name: string;
  version: string;
  domain: string;
  wave: string;
  enabled: boolean;
}

export interface ListAgentsParams {
  domain?: string;
  wave?: string;
  enabledOnly?: boolean;
}

export const agentsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    listAgents: build.query<AgentDTO[], ListAgentsParams | void>({
      query: (params) => ({ url: '/agents', params: params ?? undefined }),
      providesTags: (result) =>
        result ? [...result.map((a) => ({ type: 'Agent' as const, id: a.id })), 'Agent'] : ['Agent'],
    }),
  }),
  overrideExisting: false,
});

export const { useListAgentsQuery } = agentsApi;
