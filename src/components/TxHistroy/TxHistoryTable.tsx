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
import { TokenHistoryProps } from "../../types";
import { PUMPFUN_IMG, RAYDIUM_IMG } from "../../config";
// import { Pagination } from "../Pagination/pagination";

export const TokenHistoryTable: React.FC<{ data?: TokenHistoryProps }> = ({
  data,
}) => {
  return (
    <div className="w-full overflow-y-auto flex flex-1 px-[30px] pb-[30px]">
      <div className="flex flex-1 flex-col rounded-2xl border-[1px] border-bg_gray_light overflow-y-auto">
        <div className="m-[20px] overflow-x-auto overflow-y-auto flex flex-1 flex-col gap-[16px]">
          <div className="flex flex-row justify-between items-center">
            <p className="text-base">Transaction</p>
            {/* <div className="flex flex-row gap-4 items-center">
              <div className="relative">
                <input
                  type="text"
                  placeholder={"Search anything..."}
                  className="w-full h-[40px]  text-white placeholder-secondary_light_400 
       rounded-md pl-10 pr-4 py-2 bg-bg_gray focus:outline-none focus:ring-2 focus:ring-primary_dark_700
        transition duration-300 ease-in-out"
                />
                <div className="absolute left-3 top-1/2 -translate-y-1/2">
                  <SearchIcon />
                </div>
              </div>
            </div> */}
          </div>
          {/* <div className="flex flex-1 overflow-y-auto"> */}
          <table className="w-full border-collapse overflow-y-auto ">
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
                  <div className="table-header-style">Side</div>
                </th>
                <th className="bg-secondary_dark_600">
                  <div className="table-header-style">
                    <p className="line-clamp-1">Buy MC ($)</p>
                  </div>
                </th>
                <th className="bg-secondary_dark_600">
                <div className="table-header-style">
                    <p className="line-clamp-1">Price ($)</p>
                  </div>
                </th>
                <th className="bg-secondary_dark_600">
                <div className="table-header-style">
                    <p className="line-clamp-1">Tokens</p>
                  </div>
                </th>
                <th className="bg-secondary_dark_600">
                <div className="table-header-style">
                    <p className="line-clamp-1">Fee ($)</p>
                  </div>
                </th>
                <th className="bg-secondary_dark_600">
                <div className="table-header-style">
                    <p className="line-clamp-1">Total ($)</p>
                  </div>
                </th>
                <th className="bg-secondary_dark_600 rounded-r-md">
                  <div className="table-header-style">Gain/Loss</div>
                </th>
              </tr>
            </thead>
            <tbody className="overflow-y-auto h-full">
              {data && data.txData && data.txData.map((tx, index) => (
                <tr
                  key={index}
                  className="items-center h-[40px] xl:h-[50px] 2xl:h-[60px] text-xs xl:text-sm 2xl:text-base px-2 border-b-[1px] border-bg_gray_light hover:bg-gray-900 transition duration-100 ease-in-out"
                >
                  <td className="table-data-style px-2 w-[180px] 2xl:w-[200px]">
                    <div className="flex flex-row justify-between">
                      {shortenAddress(tx.txHash, 6)}
                      <LinkCopyComp link={tx.txHash} />
                    </div>
                  </td>
                  <td className="table-data-style w-[120px] 2xl:w-[150px]">
                    <div className="flex flex-col">
                      <p className="text-xs xl:text-sm">
                        {formatTimestamp(tx.date || 0).split(" ")[0]}
                      </p>
                      <p className="text-xxs xl:text-xs">
                        {formatTimestamp(tx.date || 0).split(" ")[1]}
                      </p>
                    </div>
                  </td>
                  <td className="table-data-style w-[100px] xl:w-[150px] 2xl:w-[180px]">
                    {tx.tokenName}
                  </td>
                  <td className="table-data-style w-[60px] 2xl:w-[100px]">
                    <div className="flex items-center justify-center">
                    {<img
                        className="w-6 h-6 mr-2"
                        src={tx.dex === "Raydium" ? RAYDIUM_IMG : PUMPFUN_IMG}
                        alt="logo" />}
                    </div>
                  </td>
                  <td className="table-data-style w-[100px] 2xl:w-[140px]">
                    <p
                      className={`w-fit rounded-full px-3 text-white ${getDevColor(
                        tx.swap
                      )}`}
                    >
                      {tx.swap}
                    </p>
                  </td>

                  <td className="table-data-style px-2">
                    {formatNumber(tx.swap === "BUY"? tx.swapMC_usd: tx.buyMC_usd)}
                  </td>
                  <td className="table-data-style px-2">
                    {formatNumber(tx.swapPrice_usd)}
                  </td>
                  <td className="table-data-style px-2">
                    {formatNumber(tx.swapAmount)}
                  </td>
                  <td className="table-data-style px-2">
                    {tx.swapFee_usd ? `${formatNumber(tx.swapFee_usd)}` : "-"}
                  </td>
                  <td className="table-data-style px-2 w-[100px] xl:w-[140px] 2xl:w-[180px]">
                    <div className="flex flex-col flex-1">
                      <p>{formatNumber(tx.swapAmount * tx.swapPrice_usd)}</p>
                    </div>
                  </td>
                  <td
                    className={`table-data-style flex-col w-[80px] xl:w-[100px] 2xl:w-[120px] ${getSideColor(
                      0
                    )} `}
                  >
                    {tx.swap === "BUY" ? (
                      "-"
                    ) : (
                      <>
                        <MakePnlComp_USD value={tx.swapProfit_usd || 0} />
                        <MakePnlComp_PER
                          value={tx.swapProfitPercent_usd || 0}
                        />
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
