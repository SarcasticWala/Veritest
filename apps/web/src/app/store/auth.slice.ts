import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  userId: string | null;
  accessToken: string | null;
}

const initialState: AuthState = { userId: null, accessToken: null };

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setSession(state, action: PayloadAction<{ userId: string; accessToken: string }>) {
      state.userId = action.payload.userId;
      state.accessToken = action.payload.accessToken;
      sessionStorage.setItem('accessToken', action.payload.accessToken);
    },
    clearSession(state) {
      state.userId = null;
      state.accessToken = null;
      sessionStorage.removeItem('accessToken');
    },
  },
});

export const { setSession, clearSession } = authSlice.actions;
export default authSlice.reducer;
