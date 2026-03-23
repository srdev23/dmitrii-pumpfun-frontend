import { createSlice } from "@reduxjs/toolkit";

interface WorkingState {
  isSniping: boolean;
}

const initialState: WorkingState = {
  isSniping: true,
};

export const botSlice = createSlice({
  name: "sniping",
  initialState,
  reducers: {
    setIsSniping: (state, action) => {
      state.isSniping = action.payload;
    },
  },
});

export const { setIsSniping } = botSlice.actions;
export default botSlice.reducer;
