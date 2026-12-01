import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

/**
 * One RTK Query base API for all server data (projects, requirements, test cases, agent runs,
 * reports, …) — per the resolved state-management decision: Redux Toolkit slices are for
 * shared UI/session state only, RTK Query owns every server-derived value and its cache.
 */
export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/v1',
    credentials: 'include',
    prepareHeaders: (headers) => {
      const token = sessionStorage.getItem('accessToken');
      if (token) headers.set('authorization', `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: [
    'Workspace',
    'Project',
    'Requirement',
    'Source',
    'Agent',
    'AgentRun',
    'Workflow',
    'TestCase',
    'Execution',
    'Finding',
    'Defect',
    'Integration',
    'AuditEvent',
    'Report',
  ],
  endpoints: () => ({}),
});
