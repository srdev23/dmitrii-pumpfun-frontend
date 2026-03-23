export interface AssetData {
  mint: string;
  tokenName?: string;
  tokenSymbol?: string;
  tokenImage?: string;
  tokenCreateTime?: number;

  investedAmount?: number;
  investedPrice_usd?: number;
  investedMC_usd?: number;
  investedAmount_usd?: number;

  currentAmount?: number;
  currentPrice_usd?: number;
  currentMC_usd?: number;

  pnl: {
    profit_usd?: number;
    percent?: number;
  };
  holding: {
    value_usd?: number;
    // tokenAmount?: number;
  };
  sellingStep?: number;
  dex?: string;
  revenue?: number;
  realisedProfit?: number;
  unRealizedProfit?: number;
  totalFee?: number;
}
