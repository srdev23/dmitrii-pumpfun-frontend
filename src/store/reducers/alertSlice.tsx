import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IAlertMsg } from "../../types";

interface AlertState {
  alerts: IAlertMsg[];
}

const initialState: AlertState = {
  alerts: [],
};

const alertSlice = createSlice({
  name: "alerts",
  initialState,
  reducers: {
    addAlert: (state, action: PayloadAction<IAlertMsg[]>) => {
      state.alerts = action.payload;
    },
    clearAlerts: (state) => {
      state.alerts = [];
    },
    removeOneAlert: (state, action: PayloadAction<number>) => {
      state.alerts.splice(action.payload, 1);
    },
  },
});

export const { addAlert, clearAlerts, removeOneAlert } = alertSlice.actions;
export default alertSlice.reducer;
