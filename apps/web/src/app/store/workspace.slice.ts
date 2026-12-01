import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface WorkspaceState {
  activeWorkspaceId: string | null;
  activeProjectId: string | null;
}

const initialState: WorkspaceState = { activeWorkspaceId: null, activeProjectId: null };

const workspaceSlice = createSlice({
  name: 'workspace',
  initialState,
  reducers: {
    setActiveWorkspace(state, action: PayloadAction<string>) {
      state.activeWorkspaceId = action.payload;
    },
    setActiveProject(state, action: PayloadAction<string>) {
      state.activeProjectId = action.payload;
    },
  },
});

export const { setActiveWorkspace, setActiveProject } = workspaceSlice.actions;
export default workspaceSlice.reducer;
