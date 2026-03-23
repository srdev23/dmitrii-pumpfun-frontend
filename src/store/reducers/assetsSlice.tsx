import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AssetData } from "../../types/assets/assets";

interface AssetState {
  assets: AssetData[];
  error: string | null;
}

const initialState: AssetState = {
  assets: [],
  error: null,
};

const assetSlice = createSlice({
  name: "assets",
  initialState,
  reducers: {
    setAssets: (state, action: PayloadAction<AssetData[]>) => {
      state.assets = action.payload;
    },
    addAsset: (state, action: PayloadAction<AssetData>) => {
      state.assets.unshift(action.payload);
    },
    updateAsset: (state, action: PayloadAction<AssetData>) => {
      const index = state.assets.findIndex(
        (asset) => asset.mint === action.payload.mint
      );
      if (index !== -1) {
        state.assets[index] = action.payload;
      }
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const { setAssets, addAsset, updateAsset, setError } =
  assetSlice.actions;
export default assetSlice.reducer;
