import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  loading: false,
  error: null,
  user: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    authStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    authFailure: (state, action) => {
      (state.loading = false), (state.error = action.payload);
    },
    authSignOut: (state) => {
      state.loading = false;
      state.error = null;
      state.user = null;
    },
    authSuccess: (state, action) => {
      state.loading = false;
      state.error = null;
      state.user = action.payload;
    },
  },
});

export const { authFailure, authSignOut, authStart, authSuccess } =
  authSlice.actions;

export default authSlice.reducer;
