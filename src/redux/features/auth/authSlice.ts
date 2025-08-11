import type { TAuth } from "@/interfaces/user.interface";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type TAuthState = {
  user: null | TAuth;
  token: "" | string;
};

const initialState: TAuthState = {
  user: null,
  token: "",
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<TAuthState>) {
      const { user, token } = action.payload;
      state.user = user;
      state.token = token;
    },
    signout(state) {
      state.user = null;
      state.token = "";
    },
  },
});

export const { setUser, signout } = authSlice.actions;

export default authSlice;
