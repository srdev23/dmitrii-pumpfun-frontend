import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./reducers/userSlice";
import tokenReducer from "./reducers/tokenSlice";
import assetsReducer from "./reducers/assetsSlice";
import txReducer from "./reducers/txSlice";
import botReducer from "./reducers/botSlice";
import alertReducer from "./reducers/alertSlice";
import  loadingReducer from "./reducers/loadingSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    assets: assetsReducer,
    token: tokenReducer,
    transactions: txReducer,
    bot: botReducer,
    alerts: alertReducer,
    loading: loadingReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
