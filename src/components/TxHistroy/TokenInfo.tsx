import { toast } from "react-toastify";
import { ArrowDownIcon, ArrowUpIcon } from "../../assets";
import { TokenHistoryProps } from "../../types";
import api from "../../utils/api";
import {
  formatAddress,
  formatNumber,
  getAgeColor,
  getTimeDelta,
  LinkCopyComp,
  MakePnlComp_PER,
  MakePnlComp_USD,
} from "../../utils/utils";
import { CustomLoading } from "../Loading/CustomLoading";
import { useState } from "react";
import { ActionModal } from "../ActionModal";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store";
import { setLoading } from "../../store/reducers/loadingSlice";

export const TokenInfo: React.FC<{ data?: TokenHistoryProps }> = ({ data }) => {
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const loading = useSelector((state: RootState) => state.loading.isLoading);

  const dispatch = useDispatch();
  const handleSell = async () => {
    setIsUpdateModalOpen(false);
    dispatch(setLoading(true));
    
    try {
      const body = {
        mint: data?.tokenData?.mint,
      };
      const rlt = await api.post("/assets/selltoken", body);
      
      if (rlt.status === 200) {
        toast.success("Token sold successfully");
      } else {
        toast.error("Token sell failed");
      }
    } catch (error) {
      toast.error("Token sell failed");
    } finally {
      dispatch(setLoading(false));
    }
  };
  const handleCancel = () => {
    setIsUpdateModalOpen(false);
  };
  const handleSellClick = () => {
    if(data?.tokenData?.currentAmount === 0) {
      toast.error("There is no  token to sell");;
      return;
    }
    setIsUpdateModalOpen(true)
  }
  return (
    <>
      {data ? (
        <div className="flex flex-col justify-between items-center gap-5 px-[30px] my-[24px]">
          <div className="flex flex-col xl:flex-row  justify-between w-full rounded-md border-[1px] border-bg_gray_light md:pl-4 md:py-4 pl-2 py-2 items-start gap-2">
            <div className="flex flex-row items-center gap-2">
              <img
                src={data.tokenData?.tokenImage}
                alt={data.tokenData?.tokenName}
                className=" object-cover rounded-full w-[22px] h-[22px] xl:w-[30px] xl:h-[30px] 2xl:w-[38px] 2xl:h-[38px] flex items-center"
              />

              <div className="flex flex-col items-start justify-start">
                <p className="font-medium line-clamp-1">
                  {data.tokenData?.tokenName} ({data.tokenData?.tokenSymbol})
                </p>

                <div className="flex flex-row gap-2">
                  <p className="text-text_dark text-start text-xxs lg:text-xs">
                    {formatAddress(data.tokenData?.mint || "")}
                  </p>

                  <LinkCopyComp link={data.tokenData?.mint || ""} />
                  <div className="flex flex-row  items-center justify-center">
                    <div className="-translate-y-[1px] -translate-x-1">
                      {Number(data.tokenData?.pnl.percent) >= 0 ? (
                        <ArrowUpIcon />
                      ) : (
                        <ArrowDownIcon />
                      )}
                    </div>
                    <MakePnlComp_PER
                      value={Number(data.tokenData?.pnl.percent)}
                    />
                  </div>
                  <MakePnlComp_USD
                    value={Number(data.tokenData?.unRealizedProfit || 0)}
                  />
                </div>
              </div>
            </div>
            <div className="flex flex-row">
              <div className="flex flex-col items-center justify-center pr-10">
                <p className="text-text_dark text-start text-xxs lg:text-xs">
                  Total Invested
                </p>
                <p className="text-start text-sm lg:text-md xl:text-md 2xl:text-xl text-white">
                  ${formatNumber(data.tokenData?.investedAmount_usd || 0)}
                </p>
              </div>
              <div className="flex flex-col items-center justify-center px-8 xl:px-12 border-x-[1px] border-bg_gray_light">
                <p className="text-text_dark text-start text-xxs lg:text-xs">
                  Revenue
                </p>
                <p className="text-start text-sm lg:text-md xl:text-md 2xl:text-xl text-white">
                {`${
                    Number(data.tokenData?.revenue) >= 0 ? "" : "- "
                  }$${formatNumber(data.tokenData?.revenue || 0)}`}
                </p>
              </div>
              <div className="flex flex-col items-center justify-center px-8 xl:px-12 border-x-[1px] border-bg_gray_light">
                <p className="text-text_dark text-start text-xxs lg:text-xs">
                  Realised Profit
                </p>
                <p className="text-start text-sm lg:text-md xl:text-md 2xl:text-xl text-white">
                {`${
                    Number(data.tokenData?.realisedProfit) >= 0 ? "" : "- "
                  }$${formatNumber(data.tokenData?.realisedProfit || 0)}`}
                </p>
              </div>
              <div className="flex flex-col items-center justify-center px-8 xl:px-12 border-x-[1px] border-bg_gray_light">
                <p className="text-text_dark text-start text-xxs lg:text-xs">
                  Unrealised Profit
                </p>

                <p
                  className={`text-start text-sm lg:text-md xl:text-md 2xl:text-xl text-white`}
                >
                  {`${
                    Number(data.tokenData?.unRealizedProfit) >= 0 ? "" : "- "
                  }$${formatNumber(data.tokenData?.unRealizedProfit || 0)}`}
                </p>
              </div>
              <div className="flex flex-col items-center justify-center px-10 ">
                <p className="text-text_dark text-start text-xxs lg:text-xs">
                  Fee paid
                </p>
                <p className="text-start text-sm lg:text-md xl:text-md 2xl:text-xl text-white">
                  ${formatNumber(data.tokenData?.totalFee || 0)}
                </p>
              </div>
            </div>
          </div>
          <div className="w-full border-b-[1px] border-bg_gray_light">
            <table className="w-full border-collapse">
              <thead className="sticky top-0 z-20 ">
                <tr className="h-[32px] text-center items-center text-xs xl:text-sm 2xl:text-base text-text_dark ">
                  <th className="px-2 bg-secondary_dark_600 rounded-l-md">
                    <p className="table-header-style !line-clamp-1">age</p>
                  </th>
                  <th className="bg-secondary_dark_600">
                    <p className="table-header-style !line-clamp-1">
                      Current Price
                    </p>
                  </th>
                  <th className="bg-secondary_dark_600">
                    <p className="table-header-style !line-clamp-1">MC, $</p>
                  </th>
                  <th className="bg-secondary_dark_600">
                    <p className="table-header-style !line-clamp-1">
                      Buy Price
                    </p>
                  </th>

                  <th className="bg-secondary_dark_600">
                    <p className="table-header-style !line-clamp-1 ">
                      Holdings
                    </p>
                  </th>
                  <th className="bg-secondary_dark_600 rounded-r-md"></th>
                </tr>
              </thead>
              <tbody>
                <tr className="items-center !h-[50px] text-xs xl:text-sm 2xl:text-base p-2">
                  <td
                    className={`table-data-style ${getAgeColor(
                      getTimeDelta(
                        data.tokenData?.tokenCreateTime || Date.now()
                      )
                    )} w-[120px] xl:w-[140px] 2xl:w-[170px] p-2`}
                  >
                    {getTimeDelta(
                      data.tokenData?.tokenCreateTime || Date.now()
                    )}
                  </td>
                  <td className="table-data-style">
                    ${formatNumber(data.tokenData?.currentPrice_usd || 0)}
                  </td>
                  <td className="table-data-style">
                    ${formatNumber(data.tokenData?.currentMC_usd || 0)}
                  </td>
                  <td className="table-data-style">
                    ${formatNumber(data.tokenData?.investedPrice_usd || 0)}
                  </td>

                  <td className="table-data-style flex-col pl-2">
                    <div className="flex flex-row gap-2">
                      <div>
                        <p className="text-xs xl:text-sm">
                          $
                          {formatNumber(
                            data.tokenData?.holding?.value_usd || 0
                          )}
                        </p>
                        <p className="text-xxs xl:text-xs">
                          {formatNumber(data.tokenData?.currentAmount || 0)}{" "}
                          {data.tokenData?.tokenSymbol}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="table-data-style w-[80px] lg:w-[120px] xl:w-[160px] 2xl:w-[200px]">
                    <div
                      className=" inline-flex text-sm text-white transition-all duration-300 ease-in-out text-center items-center justify-center bg-primary_dark_500 hover:bg-primary_dark_700 rounded-md h-[40px] w-[80px] lg:w-[120px] xl:w-[160px] 2xl:w-[200px]"
                      onClick={handleSellClick}
                    >
                      Sell
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <CustomLoading />
      )}
      <ActionModal
        isUpdateModalOpen={isUpdateModalOpen}
        setIsUpdateModalOpen={setIsUpdateModalOpen}
        handleCancel={handleCancel}
        handleUpdate={handleSell}
        title="Sell Token"
        content="Are you sure you want to sell this token?"
      />
      {loading && <CustomLoading />}
    </>
  );
};
