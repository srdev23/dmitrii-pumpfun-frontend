import React from "react";
import {
  formatNumber,
  formatTimestamp,
  getDevColor,
  getSideColor,
  LinkCopyComp,
  MakePnlComp_PER,
  MakePnlComp_USD,
  shortenAddress,
} from "../../utils/utils";
import "tippy.js/dist/tippy.css";
import { DownSortIcon, UpSortIcon } from "../../assets";
import { ITxn } from "../../types/txns/txns";
import { SortConfig, SortField } from "../../types";
import { NoData } from "../NoData/NoData";
import { useNavigate } from "react-router-dom";
import { PUMPFUN_IMG, RAYDIUM_IMG } from "../../config";

interface TxnTableProps {
  txns: ITxn[];
  sortConfig: SortConfig;
  handleSort: (field: SortField) => void;
}

export const TxnTable: React.FC<TxnTableProps> = ({
  txns,
  sortConfig,
  handleSort,
}) => {
  const naviage = useNavigate();
  return (
    <div className="w-full h-full px-[30px] shadow-md overflow-x-auto min-w-[1000px] overflow-y-auto flex flex-1 flex-col">
      <table className="w-full border-collapse">
        <thead className="sticky top-0 z-20 ">
          <tr className="h-[40px] text-center items-center text-xs xl:text-sm 2xl:text-base text-text_dark ">
            <th className="bg-secondary_dark_600 rounded-l-md px-2 ">
              <div className="table-header-style">Transaction</div>
            </th>
            <th className="bg-secondary_dark_600">
              <div className="table-header-style">Time</div>
            </th>
            <th className="bg-secondary_dark_600">
              <div className="table-header-style">Token</div>
            </th>
            <th className="bg-secondary_dark_600">
              <div className="table-header-style flex !items-center !justify-center"><p className="text-center flex">Dex</p></div>
            </th>
            <th className="bg-secondary_dark_600">
              <div className="table-header-style text-center ml-2">Side</div>
            </th>
            <th className="bg-secondary_dark_600 ">
              <div
                className="table-header-style gap-2"
                onClick={() => handleSort("marketCap" as SortField)}
              >
                <p className=" line-clamp-1">Side MC ($)</p>
                {sortConfig.field === "marketCap" &&
                sortConfig.order === "desc" ? (
                  <UpSortIcon />
                ) : (
                  <DownSortIcon />
                )}
              </div>
            </th>

            <th className="bg-secondary_dark_600 ">
              <div
                className="table-header-style gap-2"
                onClick={() => handleSort("price" as SortField)}
              >
                <p className=" line-clamp-1">Buy MC ($)</p>
                {sortConfig.field === "price" && sortConfig.order === "desc" ? (
                  <UpSortIcon />
                ) : (
                  <DownSortIcon />
                )}
              </div>
            </th>
            <th className="bg-secondary_dark_600">
              <div className="table-header-style">MC, $</div>
            </th>
            <th className="bg-secondary_dark_600 ">
              <div
                className="table-header-style gap-2"
                onClick={() => handleSort("tokenAmount" as SortField)}
              >
                Tokens
                {sortConfig.field === "tokenAmount" &&
                sortConfig.order === "desc" ? (
                  <UpSortIcon />
                ) : (
                  <DownSortIcon />
                )}
              </div>
            </th>
            <th className="bg-secondary_dark_600 ">
              <div
                className="table-header-style gap-2"
                onClick={() => handleSort("jitoTip" as SortField)}
              >
                Fee ($)
                {sortConfig.field === "jitoTip" &&
                sortConfig.order === "desc" ? (
                  <UpSortIcon />
                ) : (
                  <DownSortIcon />
                )}
              </div>
            </th>
            <th className="bg-secondary_dark_600">
              <div className="table-header-style">Total ($)</div>
            </th>
            <th className="bg-secondary_dark_600 rounded-r-md">
              <div className="table-header-style">Gain/Loss</div>
            </th>
          </tr>
        </thead>
        <tbody className="overflow-y-auto h-full">
          {txns && txns.map((tx, index) => (
            <tr
              key={index}
              className="items-center h-[40px] xl:h-[50px] 2xl:h-[60px] text-xs xl:text-sm 2xl:text-base px-2 border-b-[1px] border-bg_gray_light hover:bg-gray-900 transition duration-100 ease-in-out"
            >
              <td className="table-data-style px-2">
                <div className="flex flex-row justify-between pr-4">
                  {shortenAddress(tx.txHash)}
                  <LinkCopyComp link={tx.txHash} />
                </div>
              </td>
              <td className="table-data-style  w-[100px] 2xl:w-[120px] !py-0">
                <div className="flex flex-col">
                  <p className="text-xs xl:text-sm">
                    {formatTimestamp(tx.date || 0).split(" ")[0]}
                  </p>
                  <p className="text-xxs xl:text-xs">
                    {formatTimestamp(tx.date || 0).split(" ")[1]}
                  </p>
                </div>
              </td>
              <td className="table-data-style w-[180px] 2xl:w-[350px] pr-4">
                <div className="flex flex-row justify-between items-center ">
                  <div
                    className="flex flex-row items-center gap-2 hover:text-white"
                    onClick={() => naviage("/assets/" + tx.mint)}
                  >
                    <div className="aspect-square w-[22px] h-[22px] xl:w-[26px] xl:h-[26px] 2xl:w-[32px] 2xl:h-[32px] flex items-center">
                      {tx.tokenImage && (
                        <img
                          src={tx.tokenImage}
                          alt={tx.tokenName}
                          className="aspect-square object-cover rounded-full w-[22px] h-[22px] xl:w-[26px] xl:h-[26px] 2xl:w-[32px] 2xl:h-[32px] flex items-center"
                        />
                      )}
                    </div>

                    <div className="flex flex-col justify-start">
                      <p className="font-medium line-clamp-1">{tx.tokenName}</p>

                      <p className=" text-start text-xxs xl:text-xs line-clamp-1">
                        {tx.tokenSymbol} ({shortenAddress(tx.mint)})
                      </p>
                    </div>
                  </div>
                  <LinkCopyComp link={tx.mint} />
                </div>
              </td>
              <td className="table-data-style w-[30px] 2xl:w-[80px]">
                <div className="flex items-center justify-center">
                {<img
                    className="w-4 h-4 mr-2"
                    src={tx.dex === "Raydium" ? RAYDIUM_IMG : PUMPFUN_IMG}
                    alt="logo" />}
                </div>
              </td>
              <td className="table-data-style w-[80px] 2xl:w-[100px]">
                <p className={`w-fit rounded-full px-3 text-white ${getDevColor(tx.swap || "")}`}>
                  {tx.swap}
                </p>
              </td>
              {/* side mc */}
              <td className="table-data-style">
                ${formatNumber(tx.swapMC_usd || 0)}
              </td>
              {/* buy mc */}
              <td className="table-data-style">
                ${formatNumber(tx.buyMC_usd || 0)}
              </td>
              <td className="table-data-style">
                ${formatNumber(tx.currentMC_usd || 0)}
              </td>

              <td className="table-data-style px-2">
                {formatNumber(tx.swapAmount || 0)}
              </td>
              <td className="table-data-style px-2">
                {tx.swapFee_usd ? `$${formatNumber(tx.swapFee_usd)}` : "-"}
              </td>
              <td className="table-data-style px-2">
                {formatNumber(tx.swapAmount_usd)}
              </td>
              <td className={`table-data-style ${getSideColor(0)} pr-2 min-w-[80px]`}>
                {tx.swap === "BUY" ? ("-") : (
                  <>
                    <MakePnlComp_USD value={tx.swapProfit_usd || 0} />
                    <MakePnlComp_PER value={tx.swapProfitPercent_usd || 0} />
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {txns?.length === 0 && <NoData />}
    </div>
  );
};
