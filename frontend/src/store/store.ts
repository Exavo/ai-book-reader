import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SessionState {
  token: string | null;
  email: string | null;
}

const initialState: SessionState = {
  token: null,
  email: null
};

const sessionSlice = createSlice({
  name: 'session',
  initialState,
  reducers: {
    setSession(state, action: PayloadAction<SessionState>) {
      state.token = action.payload.token;
      state.email = action.payload.email;
    },
    clearSession(state) {
      state.token = null;
      state.email = null;
    }
  }
});

export const { setSession, clearSession } = sessionSlice.actions;

export const store = configureStore({
  reducer: {
    session: sessionSlice.reducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
