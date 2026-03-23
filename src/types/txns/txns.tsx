export interface ITxn {
  txHash: string;
  mint: string;
  txTime: number;
  tokenName: string;
  tokenSymbol: string;
  tokenImage: string;
  swap: "BUY" | "SELL";
  swapPrice_usd: number;
  swapAmount: number;
  swapAmount_usd:number;
  swapSolAmount?: number;
  swapFee_usd: number;
  swapMC_usd: number;
  swapProfit_usd?: number;
  swapProfitPercent_usd?: number;
  currentMC_usd: number;
  buyMC_usd: number;
  date: number;
  dex: "Raydium" | "Pumpfun"
}
