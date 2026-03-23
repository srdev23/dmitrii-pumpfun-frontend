import { toast } from "react-toastify";
import { CopyIcon } from "../assets";
import { useState } from "react";
import { BuySettingInterface } from "../types";
import { SellSettingInterface } from "../components/Settings/SellSettingContent";

export const formatNumber = (num: number): string => {
  // if (num <= 0.000_000_000_01) return "0";
  if (typeof num !== "number" || isNaN(num)) return "0";
  if (num === null || num === 0) return "0";

  const absNum = Math.abs(num);

  if (absNum >= 1000000000) {
    return (Math.floor(absNum / 10000000) / 100).toFixed(2) + "B";
  } else if (absNum >= 1000000) {
    return (Math.floor(absNum / 10000) / 100).toFixed(2) + "M";
  } else if (absNum >= 1000) {
    return (Math.floor(absNum / 10) / 100).toFixed(2) + "K";
  }

  if (absNum < 1) {
    // const str = absNum.toString();
    const str = absNum.toFixed(20); // Increase precision
    const [, decimal] = str.split(".");
    let zeroCount = 0;

    if (!decimal) return absNum.toFixed(2);

    for (const char of decimal) {
      if (char === "0") {
        zeroCount++;
      } else {
        break;
      }
    }

    if (zeroCount >= 2) {
      const subscript = zeroCount
        .toString()
        .split("") && zeroCount
        .toString()
        .split("")
        ?.map((n) => String.fromCharCode(0x2080 + parseInt(n)))
        .join("");

      const remainingDigits = parseFloat(
        `0.${decimal.slice(zeroCount)}`
      ).toFixed(3);
      return `0.0${subscript}${remainingDigits.slice(2)}`;
    }
    return absNum.toFixed(3);
  }
  return absNum.toFixed(3);
};

export const formatAddress = (address: string): string => {
  if (address?.length <= 8) return address;
  return `${address.slice(0, 5)}...${address.slice(-3)}`;
};

export const formatTimestamp = (timestamp: number) => {
  const date = new Date(timestamp);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  const seconds = String(date.getSeconds());

  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
};

export const shortenAddress = (address: string, chars = 4): string => {
  return `${address.slice(0, chars)}...${address.slice(-chars)}`;
};

export const getTimeDelta = (timestamp: number): string => {
  const now = Date.now();
  const diff = now - timestamp;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (days > 0) return `${days}d`;
  if (hours > 0) return `${hours}h`;
  if (minutes > 0) return `${minutes}m`;
  return "now";
};

export const copyToClipboard = async (text: string, alarmtxt?: string) => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text);
    } else {
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.position = "fixed";
      textArea.style.left = "-999999px";
      textArea.style.top = "-999999px";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand("copy");
      } finally {
        textArea.remove();
      }
    }
    const msg = "Copied to clipboard" + (alarmtxt ? `\n${alarmtxt}` : "");
    toast.success(msg);
  } catch (error) {
    toast.error("Failed to copy to clipboard");
  }
};

export const getPumpfunUrlForToken = (mint: string) => {
  return `https://pump.fun/${mint}`;
};

export const getSolscanUrlForTx = (sign: string) => {
  return `https://solscan.io/tx/${sign}`;
};

export const getDevColor = (dev: string) => {
  dev = dev.toLocaleLowerCase();
  if (dev === "buy" || dev === "hodl") {
    return "bg-success_dark_700 border-[1px]  border-success_default";
  }
  if (dev === "sell" || dev === "sell all") {
    return "bg-error_dark_700 border-[1px]  border-error_default";
  }
  if (dev === "raydium") {
    return "bg-[#A96E18] border-[1px]  border-[#ECAC31]";
  }
  return "";
};

export const handleTxClick = (txHash: string) => {
  // const url = `https://solscan.io/tx/${txHash}`;
  copyToClipboard(txHash);
};

export const handleTokenClick = (ca: string) => {
  // const url = `https://solscan.io/token/${ca}`;
  copyToClipboard(ca);
};

export const getSideColor = (profit: number) => {
  if (profit > 0) {
    return "text-color_green";
  }
  if (profit < 0) {
    return "text-color_red";
  }
  return "";
};

export const getAgeColor = (age: string) => {
  if (age.slice(-1) === "h" || age.slice(-1) === "m") {
    return "text-color_green";
  }
  return "";
};

export const getPnLColor = (value: number) => {
  if (value > 0) return "text-color_green";
  if (value < 0) return "text-color_red";
  return "";
};

export const MakePnlComp_USD = ({
  value,
  isInfo,
}: {
  value: number | undefined;
  isInfo?: boolean;
}) => {
  return (
    <p
      className={`${
        isInfo ? "line-clamp-1 text-xxs xl:text-xs" : "text-xs xl:text-sm"
      } ${getPnLColor(value || 0)}`}
    >
      {`${Number(value) >= 0 ? "+ " : "- "}$${formatNumber(value || 0)}`}
    </p>
  );
};

export const MakePnlComp_PER = ({ value }: { value: number | undefined }) => {
  return (
    <p className={`line-clamp-1 text-xxs xl:text-xs ${getPnLColor(Number(value) || 0)}`}>
      {`${Number(value) >= 0 ? "+ " : "- "}${formatNumber(value || 0)}%`}
    </p>
  );
};

// export const MakeLSComp_PER = ({ value }: { value: number | undefined }) => {
//   return (
//     <p className={`text-xxs lg:text-xs ${getPnLColor(Number(value) || 0)}`}>
//       {`${Number(value) >= 0 ? "+ " : "- "}${formatNumber(value || 0)}%`}
//     </p>
//   );
// };

export const LinkCopyComp = ({ link }: { link: string }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="flex items-center justify-end w-[32px] hover:cursor-pointer"
      onClick={() => {
        handleTokenClick(link || "");
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CopyIcon value={isHovered ? "#ffffff" : "#929292"} />
    </div>
  );
};

export const ValidBuySetting = (tmpSetting: BuySettingInterface) => {
  let isValid = true;
  let msg = "";
  if (tmpSetting.age.start > tmpSetting.age.end)
    return { isValid: false, msg: "Start age must be less than end age" };
  if (tmpSetting.marketCap.min > tmpSetting.marketCap.max)
    return {
      isValid: false,
      msg: "Min market cap must be less than max market cap",
    };
  if (tmpSetting.marketCap.min < 0 || tmpSetting.marketCap.max < 0)
    return {
      isValid: false,
      msg: "Market cap must be greater than 0",
    };
  if (tmpSetting.maxDevHoldingAmount.value > 100)
    return {
      isValid: false,
      msg: "Max dev holding amount must be less than 100%",
    };
  if (tmpSetting.holders.value < 0)
    return {
      isValid: false,
      msg: "Holders must be greater than 0",
    };
  if (tmpSetting.jitoTipAmount < 0.00001)
    return {
      isValid: false,
      msg: "Jito tip amount must be greater than 0.00001",
    };
  if (tmpSetting.slippage < 0.001 || tmpSetting.slippage > 100)
    return {
      isValid: false,
      msg: "Slippage must be between 0.001 and 100",
    };
  if (tmpSetting.investmentPerToken < 1e-7)
    return {
      isValid: false,
      msg: "Investment per token must be greater than 0.0000001",
    };
  if (tmpSetting.age.start < 0 || tmpSetting.age.end < 0)
    return {
      isValid: false,
      msg: "Age must be greater than 0",
    };

  return { isValid, msg };
};

export const ValidSellSetting = (sellSetting: SellSettingInterface) => {
  let isValid = true;
  let msg = "";
  if (sellSetting.lossExitPercent > 100 || sellSetting.lossExitPercent < 0)
    return {
      isValid: false,
      msg: "Loss exit percent must be between 0 and 100",
    };

  if (sellSetting.mcChange.percentValue > 100 || sellSetting.mcChange.percentValue <= 0)
    return {
      isValid: false,
      msg: "MC change percent must be between 0 and 100",
    };

  if (sellSetting.mcChange.duration <= 0)
    return {
      isValid: false,
      msg: "MC change duration must be between 0 and 100",
    };

  let salePercentSum = 0;
  for (let i = 0; i < sellSetting.saleRules?.length; i++) {
    salePercentSum += sellSetting.saleRules[i].percent;
  }
  if (salePercentSum > 100)
    return {
      isValid: false,
      msg: "Sale percent must be less than 100",
    };
  for (let i = 1; i < sellSetting.saleRules?.length; i++) {
    if (sellSetting.saleRules[i].revenue < sellSetting.saleRules[i - 1].revenue)
      return {
        isValid: false,
        msg: "Sales rates should be displayed in increasing order.",
      };
  }
  return { isValid, msg };
};

export const validateEmail = (email: string): boolean => {
  const emailPattern = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
  return emailPattern.test(email);
};