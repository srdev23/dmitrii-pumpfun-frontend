import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ITxn } from "../../types/txns/txns";


interface TransactionState {
  transactions: ITxn[];
  error: string | null;
}

const initialState: TransactionState = {
  transactions: [],
  error: null,
};

const transactionSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    setTransactions: (state, action: PayloadAction<ITxn[]>) => {
      state.transactions = action.payload;
    },
    addTransaction: (state, action: PayloadAction<ITxn>) => {
      state.transactions.unshift(action.payload);
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const { setTransactions, addTransaction, setError } =
  transactionSlice.actions;
export default transactionSlice.reducer;
