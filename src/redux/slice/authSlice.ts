//src/redux/slice/authSlice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { PlatformUser } from "@/types/auth.types";

interface AuthState {
  user: PlatformUser | null;
}

const initialState: AuthState = {
  user: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setAuth(state, action: PayloadAction<PlatformUser>) {
      state.user   = action.payload;
    },
    clearAuth(state) {
      state.user  = null;
    },
  },
});

export const { setAuth, clearAuth } = authSlice.actions;
export default authSlice.reducer;