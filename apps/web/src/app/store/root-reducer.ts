import { combineReducers } from '@reduxjs/toolkit';
import { baseApi } from '../api/baseApi';
import uiReducer from './ui.slice';
import authReducer from './auth.slice';
import workspaceReducer from './workspace.slice';

export const rootReducer = combineReducers({
  ui: uiReducer,
  auth: authReducer,
  workspace: workspaceReducer,
  [baseApi.reducerPath]: baseApi.reducer,
});

export type RootState = ReturnType<typeof rootReducer>;
