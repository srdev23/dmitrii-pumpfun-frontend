import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Token, TokenState } from "../../types/dashboard/token";

const initialState: TokenState = {
  tokens: [],
  error: null,
};

const tokenSlice = createSlice({
  name: "tokens",
  initialState,
  reducers: {
    setTokens: (state, action: PayloadAction<Token[]>) => {
      state.tokens = action.payload;
      state.error = null;
    },

    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
    },
  },
});

export const { setTokens, setError } = tokenSlice.actions;
export default tokenSlice.reducer;
