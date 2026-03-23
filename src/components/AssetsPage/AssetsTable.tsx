import React from "react";
import {
  formatNumber,
  getAgeColor,
  getTimeDelta,
  MakePnlComp_PER,
  MakePnlComp_USD,
} from "../../utils/utils";
import { useNavigate } from "react-router-dom";
import { DownSortIcon, UpSortIcon } from "../../assets";
import { AssetData } from "../../types/assets/assets";
import { SortConfig, SortField } from "../../types";
import { NoData } from "../NoData/NoData";
import { PUMPFUN_IMG, RAYDIUM_IMG } from "../../config";

interface TokenTableProps {
  tokens: AssetData[];
  sortConfig: SortConfig;
  handleSort: (field: SortField) => void;
}

export const AssetsTable: React.FC<TokenTableProps> = ({
  tokens,
  sortConfig,
  handleSort,
}) => {
  const navigate = useNavigate();
  const handleClick = ({ ca }: { ca: string }) => {
    navigate(`/assets/${ca}`);
  };
  // console.log(tokens);
  return (
    <div
      className={`w-full h-full px-[30px] shadow-md overflow-x-auto overflow-y-auto flex flex-col flex-1`}
    >
      <table className="w-full border-collapse">
        <thead className="sticky top-0 z-20 ">
          <tr className="h-[40px] text-center items-center text-xs xl:text-sm 2xl:text-base text-text_dark ">
            <th className="px-2 bg-secondary_dark_600 rounded-l-md">
              <div className="table-header-style">Token</div>
            </th>
            <th
              className="bg-secondary_dark_600"
              onClick={() => handleSort("age" as SortField)}
            >
              <div className="table-header-style gap-2">
                Age{" "}
                {sortConfig.field === "age" && sortConfig.order === "desc" ? (
                  <UpSortIcon />
                ) : (
                  <DownSortIcon />
                )}
              </div>
            </th>
            <th
              className="bg-secondary_dark_600"
              onClick={() => handleSort("price" as SortField)}
            >
              <div className="table-header-style gap-2">
                Current Price ($)
                {sortConfig.field === "price" && sortConfig.order === "desc" ? (
                  <UpSortIcon />
                ) : (
                  <DownSortIcon />
                )}
              </div>
            </th>
            <th
              className="bg-secondary_dark_600"
              onClick={() => handleSort("marketCap" as SortField)}
            >
              <div className="table-header-style gap-2">
                MC ($)
                {sortConfig.field === "marketCap" &&
                sortConfig.order === "desc" ? (
                  <UpSortIcon />
                ) : (
                  <DownSortIcon />
                )}
              </div>
            </th>
            <th className="bg-secondary_dark_600">
              <div className="table-header-style">
                <p className=" line-clamp-1">Buy Price ($)</p>
              </div>
            </th>
            <th
              className="bg-secondary_dark_600"
              onClick={() => handleSort("total_invested" as SortField)}
            >
              <div className="table-header-style gap-2">
                <p className="line-clamp-1">Total Invested ($)</p>
                {sortConfig.field === "total_invested" &&
                sortConfig.order === "desc" ? (
                  <UpSortIcon />
                ) : (
                  <DownSortIcon />
                )}
              </div>
            </th>
            <th
              className="bg-secondary_dark_600"
              onClick={() => handleSort("pnl" as SortField)}
            >
              <div className="table-header-style line-clamp-1 gap-2">
                <p className="line-clamp-1">Current PnL</p>
                {sortConfig.field === "pnl" && sortConfig.order === "desc" ? (
                  <UpSortIcon />
                ) : (
                  <DownSortIcon />
                )}
              </div>
            </th>
            <th
              className="bg-secondary_dark_600  pl-2"
              onClick={() => handleSort("holding" as SortField)}
            >
              <div className="table-header-style line-clamp-1  gap-2">
                Holdings
                {sortConfig.field === "holding" &&
                sortConfig.order === "desc" ? (
                  <UpSortIcon />
                ) : (
                  <DownSortIcon />
                )}
              </div>
            </th>
            <th
              className="bg-secondary_dark_600  pl-2"
              onClick={() => handleSort("real_profit" as SortField)}
            >
              <div className="table-header-style line-clamp-1  gap-2">
                Realized Profit ($)
                {sortConfig.field === "holding" &&
                sortConfig.order === "desc" ? (
                  <UpSortIcon />
                ) : (
                  <DownSortIcon />
                )}
              </div>
            </th>
            <th className="bg-secondary_dark_600">
              <div className="table-header-style flex !items-center !justify-center"><p className="text-center flex">Dex</p></div>
            </th>
            <th
              className="bg-secondary_dark_600 rounded-r-md pr-2"
              onClick={() => handleSort("selling_step" as SortField)}
            >
              <div className="table-header-style max-w-48 gap-2">
                <p className="line-clamp-1">Selling step</p>
                {sortConfig.field === "selling_step" &&
                sortConfig.order === "desc" ? (
                  <UpSortIcon />
                ) : (
                  <DownSortIcon />
                )}
              </div>
            </th>
          </tr>
        </thead>
        <tbody className="overflow-y-auto h-full">
          {tokens && tokens.map((token, index) => (
            <tr
              key={index}
              className="items-center h-[40px] xl:h-[50px] 2xl:h-[60px] text-xs xl:text-sm 2xl:text-base px-2 border-b-[1px] border-bg_gray_light hover:bg-gray-900 transition duration-100 ease-in-out  hover:text-white"
              onClick={() => handleClick({ ca: token.mint })}
            >
              <td className="table-data-style w-[180px] xl:w-[220px] 2xl:w-[260px] px-2">
                <div className="flex flex-row justify-between items-center pr-2 xl:pr-4 hover:text-white">
                  <div className="flex flex-row items-center gap-2">
                    <div className="w-[22px] h-[22px] xl:w-[26px] xl:h-[26px] 2xl:w-[32px] 2xl:h-[32px] flex items-center">
                      {token.tokenImage && (
                        <img
                          src={token.tokenImage}
                          alt={token.tokenName}
                          className=" object-cover rounded-full w-[22px] h-[22px] xl:w-[26px] xl:h-[26px] 2xl:w-[32px] 2xl:h-[32px] flex items-center"
                        />
                      )}
                    </div>

                    <div className="flex flex-col justify-start">
                      <p className="font-medium line-clamp-1">
                        {token.tokenName}
                      </p>

                      <p className="text-text_dark text-start text-xxs xl:text-xs line-clamp-1">
                        {token.tokenSymbol}
                      </p>
                    </div>
                  </div>
                </div>
              </td>
              <td
                className={`table-data-style ${getAgeColor(
                  getTimeDelta(token.tokenCreateTime || Date.now())
                )} w-[50px] xl:w-[60px]`}
              >
                {getTimeDelta(token.tokenCreateTime || Date.now())}
              </td>
              <td className="table-data-style w-[120px] xl:w-[140px] 2xl:w-[160px]">
                {formatNumber(token.currentPrice_usd || 0)}
              </td>
              <td className="table-data-style w-[80px] xl:w-[100px] 2xl:w-[120px]">
                {formatNumber(token.currentMC_usd || 0)}
              </td>
              <td className="table-data-style w-[80px] xl:w-[100px] 2xl:w-[120px]">
                {formatNumber(token.investedPrice_usd || 0)}
              </td>
              <td className="table-data-style w-[130px] xl:w-[150px] 2xl:w-[170px]">
                {formatNumber(token.investedAmount_usd || 0)}
              </td>
              <td className="table-data-style flex-col w-[80px] xl:w-[100px] 2xl:w-[120px]">
                <MakePnlComp_USD value={token.pnl?.profit_usd || 0} />
                <MakePnlComp_PER value={token.pnl?.percent || 0} />
              </td>
              <td className="table-data-style flex-col w-[140px] pl-2">
                <div className="flex flex-col">
                  <p className="text-xs xl:text-sm">
                    ${formatNumber(token.holding.value_usd || 0)}
                  </p>
                  <p className="text-xxs xl:text-xs line-clamp-1">
                    {formatNumber(token.currentAmount || 0)} {token.tokenSymbol}
                  </p>
                </div>
              </td>
              <td className="table-data-style w-[100px] xl:w-[120px] 2xl:w-[140px] pl-2">
                {token.realisedProfit === 0
                  ? "-"
                  : `${
                      (token.realisedProfit || 0) < 0 ? "- " : "+ "
                    } ${formatNumber(token.realisedProfit || 0)}`}
              </td>
              <td className="table-data-style w-[60px] 2xl:w-[100px]">
                <div className="flex items-center justify-center">
                {<img
                    className="w-6 h-6 mr-2"
                    src={token.dex === "Raydium" ? RAYDIUM_IMG : PUMPFUN_IMG}
                    alt="logo" />}
                </div>
              </td>
              <td className="table-data-style w-[80px] xl:w-[100px] 2xl:w-[100px] !text-center">
                <p className="text-xs xl:text-sm">{token.sellingStep || 0}</p>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {tokens?.length === 0 && <NoData />}
    </div>
  );
};
