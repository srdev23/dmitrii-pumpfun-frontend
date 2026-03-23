import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../../utils/api";
import { ActionModal } from "../ActionModal";
import { ValidSellSetting } from "../../utils/utils";
import { useDispatch } from "react-redux";
import { setLoading } from "../../store/reducers/loadingSlice";
interface SaleRule {
  percent: number;
  revenue: number;
}

export interface SellSettingInterface {
  saleRules: SaleRule[];
  lossExitPercent: number;
  mcChange: {
    percentValue: number,
    duration: number
  }
}

const initial: SellSettingInterface = {
  saleRules: [
    { percent: 10, revenue: 2 },
    { percent: 10, revenue: 10 },
    { percent: 10, revenue: 50 },
    { percent: 10, revenue: 100 },
  ],
  lossExitPercent: 30,
  mcChange: {
    percentValue: 10,
    duration: 5
  }
};

export const SellSettingContent = () => {
  const [sellSetting, setSellSetting] = useState<SellSettingInterface>(initial);
  const [tmpSetting, setTmpSetting] = useState<SellSettingInterface>(initial);
  const [isChange, setIsChange] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [isSellAllModalOpen, setIsSellAllModalOpen] = useState(false);
  const dispatch = useDispatch();
  useEffect(() => {
    api.get("setting/sell").then((res) => {
      setSellSetting(res.data);
      setTmpSetting(res.data);
    });
  }, []);

  const handleUpdate = () => {
    const settingsData = tmpSetting;
    const { isValid, msg } = ValidSellSetting(tmpSetting);
    if (!isValid) {
      toast.error(msg);
      setIsUpdateModalOpen(false);
      return;
    }
    api
      .post("setting/sell", settingsData)
      .then((res) => {
        if (res.status === 200) {
          toast.success("Update success");
        }
      })
      .catch((err: any) => {
        toast.error(err.response.data.message || "Update failed");
      });
    setIsChange(false);
    setIsUpdateModalOpen(false);
    setSellSetting(tmpSetting);
  };

  const handleSellAllToken = () => {
    toast.info("This feature could take a few minutes");
    dispatch(setLoading(true));
    api
      .post("assets/sellall")
      .then((res) => {
        if (res.status === 200) {
          toast.success("Sell all tokens and clear transactions successfully");
        }
      })
      .catch((err: any) => {
        toast.error(err.response.data.message || "Sell all tokens failed");
      })
      .finally(() => {
        dispatch(setLoading(false));
      });
      setIsSellAllModalOpen(false);
  };

  const handleCancel = () => {
    setTmpSetting(sellSetting);
    setIsUpdateModalOpen(false);
    setIsSellAllModalOpen(false);
  };

  useEffect(() => {
    setIsChange(JSON.stringify(tmpSetting) !== JSON.stringify(sellSetting));
  }, [tmpSetting, sellSetting]);

  return (
    <>
      <div className="flex flex-col h-full">
        <div className="flex flex-row items-center justify-between p-[24px] border-b-[1px] border-bg_gray_light h-[88px]">
          <div className="flex flex-row items-center gap-4">
            <p className="text-lg text-white">Sell</p>
          </div>
          {isChange && (
            <div className="flex flex-row gap-2">
              <div
                onClick={handleCancel}
                className="flex items-center justify-center rounded-md bg-bg_gray_light shadow-[inset_0_-3px_5px_1px_#F6F7FA33] p-2 h-[46px] w-[120px] hover:cursor-pointer hover:bg-primary_dark_700 transition duration-300 ease-in-out"
              >
                Cancel
              </div>
              <div
                onClick={() => setIsUpdateModalOpen(true)}
                className="flex items-center justify-center rounded-md bg-primary_dark_700 shadow-[inset_0_-3px_5px_1px_#F6F7FA33] p-2 h-[46px] w-[120px] hover:cursor-pointer hover:bg-primary_dark_800 transition duration-300 ease-in-out"
              >
                Update
              </div>
            </div>
          )}
        </div>
        <div className="flex flex-col gap-[24px] p-[24px] overflow-y-auto h-[calc(100%-88px)]">
          <div className="flex flex-col gap-4 justify-between items-center">
            {/* Sale Rule 1 */}
            {tmpSetting.saleRules && tmpSetting.saleRules.map((rule, index) => (
              <div
                className="flex flex-col gap-4 justify-between w-full"
                key={index}
              >
                <div className="flex flex-row justify-between w-full gap-4">
                  <div className="flex flex-col items-start w-[50%] flex-1 relative">
                    <p className="text-xs text-secondary_light_300 line-clamp-1">
                      Sale {index + 1}: % from Investment amount
                    </p>
                    <input
                      type="number"
                      value={rule.percent}
                      onChange={(e) => {
                        const newRules = [...tmpSetting.saleRules];
                        newRules[index] = {
                          ...rule,
                          percent: Number(e.target.value),
                        };
                        setTmpSetting({ ...tmpSetting, saleRules: newRules });
                      }}
                      className="account-input-style !pl-8 !pr-2"
                      min={0}
                    />
                    <span className="absolute left-4 top-4 translate-y-1/2 text-secondary_light_100">
                      %
                    </span>
                  </div>
                  <div className="flex flex-col items-start w-[50%] flex-1 relative">
                    <p className="text-xs text-secondary_light_300">Revenue</p>
                    <input
                      type="number"
                      value={rule.revenue}
                      onChange={(e) => {
                        const newRules = [...tmpSetting.saleRules];
                        newRules[index] = {
                          ...rule,
                          revenue: Number(e.target.value),
                        };
                        setTmpSetting({ ...tmpSetting, saleRules: newRules });
                      }}
                      className="account-input-style !pl-8 !pr-2"
                      min={0}
                    />
                    <span className="absolute left-4 top-4 translate-y-1/2 text-secondary_light_100">
                      %
                    </span>
                  </div>
                </div>
              </div>
            ))}

            {/* Loss Exit Percent */}
            <div className="flex flex-col gap-4 justify-between w-full">
              <div className="flex flex-row justify-between w-full gap-4">
                <div className="flex flex-col items-start w-[50%] flex-1 relative">
                  <p className="text-xs text-secondary_light_300">
                    Loss limit Price(sell all)
                  </p>
                  <input
                    type="number"
                    value={tmpSetting.lossExitPercent}
                    onChange={(e) =>
                      setTmpSetting({
                        ...tmpSetting,
                        lossExitPercent: Number(e.target.value),
                      })
                    }
                    className="account-input-style !pl-8"
                    min={0}
                    max={100}
                  />
                  <span className="absolute left-4 top-4 translate-y-1/2 text-secondary_light_100">
                    %
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* mc change % */}
          <div
            className="flex flex-col gap-4 justify-between w-full"
          >
            <div className="flex flex-row justify-between w-full gap-4">
              <div className="flex flex-col items-start w-[50%] flex-1 relative">
                <p className="text-xs text-secondary_light_300 line-clamp-1">
                  MarketCap Change %
                </p>
                <input
                  type="number"
                  value={Number(tmpSetting.mcChange?.percentValue)}
                  onChange={(e) => {
                    const newMCchange = {
                      percentValue: Number(e.target.value),
                      duration: tmpSetting.mcChange.duration,
                    }
                    setTmpSetting({ ...tmpSetting, mcChange: newMCchange });
                  }}
                  className="account-input-style !pl-8 !pr-2"
                  min={0}
                />
                <span className="absolute left-4 top-4 translate-y-1/2 text-secondary_light_100">
                  %
                </span>
              </div>
              <div className="flex flex-col items-start w-[50%] flex-1 relative">
                <p className="text-xs text-secondary_light_300">Duration (sec)</p>
                <input
                  type="number"
                  value={Number(tmpSetting.mcChange?.duration)}
                  onChange={(e) => {
                    const newMCchange = {
                      percentValue: tmpSetting.mcChange.percentValue,
                      duration: Number(e.target.value),
                    }
                    setTmpSetting({ ...tmpSetting, mcChange: newMCchange });
                  }}
                  className="account-input-style !pl-8 !pr-2"
                  min={0}
                />
                <span className="absolute left-4 top-4 translate-y-1/2 text-secondary_light_100">
                  s
                </span>
              </div>
            </div>
          </div>


          {/* sell all token */}
          <div
            onClick={() => setIsSellAllModalOpen(true)}
            className="flex items-center justify-center rounded-md bg-primary_dark_700 shadow-[inset_0_-3px_5px_1px_#F6F7FA33] p-2 h-[46px] w-[320px] hover:cursor-pointer hover:bg-primary_dark_800 transition duration-300 ease-in-out"
          >
            Sell All Tokens
          </div>
        </div>
      </div>
      <ActionModal
        isUpdateModalOpen={isUpdateModalOpen}
        setIsUpdateModalOpen={setIsUpdateModalOpen}
        handleCancel={handleCancel}
        handleUpdate={handleUpdate}
        title="Update Settings"
        content="Are you sure you want to update the settings?"
      />
      <ActionModal
        isUpdateModalOpen={isSellAllModalOpen}
        setIsUpdateModalOpen={setIsSellAllModalOpen}
        handleCancel={handleCancel}
        handleUpdate={handleSellAllToken}
        title="Sell All Tokens"
        content="Are you sure you want to sell all tokens and remove all transactions?"
      />
    </>
  );
};
