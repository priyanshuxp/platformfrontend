//src/redux/slice/authSlice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { PlatformUser } from "@/types/auth.types";

interface AuthState {
  user: PlatformUser | null;
  token: string | null;
}

// Hydrate token from localStorage on first load (browser only)
const initialState: AuthState = {
  user: null,
  token: typeof window !== "undefined" ? localStorage.getItem("token") : null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuth(state, action: PayloadAction<PlatformUser>) {
      state.user   = action.payload;
      state.token  = action.payload.token;
    },
    clearAuth(state) {
      state.user  = null;
      state.token = null;
    },
  },
});

export const { setAuth, clearAuth } = authSlice.actions;
export default authSlice.reducer;