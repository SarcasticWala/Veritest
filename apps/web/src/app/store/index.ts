import { configureStore } from '@reduxjs/toolkit';
import { rootReducer } from './root-reducer';
import { appMiddleware } from './middleware';

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(appMiddleware),
});

export type AppDispatch = typeof store.dispatch;
export type { RootState } from './root-reducer';
