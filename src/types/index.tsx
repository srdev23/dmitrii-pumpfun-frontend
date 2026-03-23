import { AssetData } from "./assets/assets";
import { ITxn } from "./txns/txns";

export interface ToolBoxProps {
  during: string;
  setDuring: (during: string) => void;
}

export interface SortConfig {
  field: SortField;
  order: SortOrder;
}
export type SortOrder = "asc" | "desc";
export type SortField =
  | "age"
  | "marketCap"
  | "price"
  | "jitoTip"
  | "tokenAmount"
  | "total_invested"
  | "pnl"
  | "holding"
  | "selling_step"
  | "real_profit"
  | "";

export interface AuthContextType {
  isAuthenticated: boolean;
  token: string | null;
  login: (token: string) => void;
  logout: () => void;
}

export interface SingleCalendarPickerProps {
  startDate: Date | undefined;
  endDate: Date | undefined;
  setStartDate: (date: Date | undefined) => void;
  setEndDate: (date: Date | undefined) => void;
}

export interface CalcTable {
  currentBalance: number;
  totalProfit: number;
  realProfit: number;
  unRealProfit: number;
  totalInvested: number;
  totalTickers: number;
  successTickers: number;
  totalFeePaid: number;
  currentPercent: number;
}

export interface TokenHistoryProps {
  tokenData: AssetData | null;
  txData: ITxn[] | null;
}

export interface BuySettingInterface {
  duplicates: {
    enabled: boolean;
  }
  marketCap: {
    min: number;
    max: number;
    enabled: boolean;
  };
  age: {
    start: number;
    end: number;
    enabled: boolean;
  };
  maxDevBuyAmount: {
    value: number;
    enabled: boolean;
  };
  maxDevHoldingAmount: {
    value: number;
    enabled: boolean;
  };
  holders: {
    value: number;
    enabled: boolean;
  };
  lastMinuteTxns: {
    value: number;
    enabled: boolean;
  };
  lastHourVolume: {
    value: number;
    enabled: boolean;
  };
  maxGasPrice: number;
  slippage: number;
  jitoTipAmount: number;
  investmentPerToken: number;
}

export interface MainSettingsInterface {
  isRunning: boolean;
  workingHours: {
    start: string;
    end: string;
    enabled: boolean;
  };
  isSniping: boolean;
  buyIntervalTime: number;
  sellIntervalTime: number;
}

export interface IAlertMsg {
  _id: number;
  imageUrl: string;
  title: string;
  content: string;
  link: string;
  time: number;
}
