import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../../utils/api";
import { BuySettingInterface } from "../../types";
import { ValidBuySetting } from "../../utils/utils";
import { ActionModal } from "../ActionModal";
const initical: BuySettingInterface = {
  duplicates: {
    enabled: false,
  },
  marketCap: {
    min: 1000, // 1K
    max: 10000000, // 10M usd
    enabled: false,
  },
  age: {
    start: 0, // 1m
    end: 30, // 1m
    enabled: false,
  },
  maxDevHoldingAmount: {
    value: 10, //10%
    enabled: false,
  },
  maxDevBuyAmount: {
    value: 10, // 10SOL
    enabled: false,
  },
  holders: {
    value: 10, // over 10
    enabled: false,
  },
  lastMinuteTxns: {
    value: 0,
    enabled: false,
  },
  lastHourVolume: {
    value: 0,
    enabled: false,
  },
  maxGasPrice: 0.00001,
  slippage: 100,
  jitoTipAmount: 0.0001,
  investmentPerToken: 0.0001,
};
export const BuySettingContent = () => {
  const [buySetting, setBuySetting] = useState<BuySettingInterface>(initical);
  const [tmpSetting, setTmpSetting] = useState<BuySettingInterface>(initical);
  const [isChange, setIsChange] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);

  useEffect(() => {
    api.get("setting/buy").then((res) => {
      // console.log(res.data);
      setBuySetting(res.data);
      setTmpSetting(res.data);
    });
  }, []);

  const handleUpdate = () => {
    // console.log("settingsData", settingsData);
    const settingsData = tmpSetting;
    const {isValid, msg} = ValidBuySetting(tmpSetting);
    if(!isValid) {
      toast.error(msg);
      setIsUpdateModalOpen(false);
      return;
    }
    api
      .post("setting/buy", settingsData)
      .then((res) => {
        if (res.status === 200) {
          toast.success("Update success");
        }
      })
      .catch((err: any) => {
        toast.error(err.response.data.message || "Update failed");
        console.log(err);
      });
    setIsUpdateModalOpen(false);
    setIsChange(false);
    setBuySetting(tmpSetting);
  };

  const handleCancel = () => {
    setTmpSetting(buySetting);
  };

  useEffect(() => {
    setIsChange(JSON.stringify(tmpSetting) !== JSON.stringify(buySetting));
  }, [tmpSetting, buySetting]);

  return (
    <>
      <div className="flex flex-col h-full">
        <div className="flex flex-row items-center justify-between p-[24px] border-b-[1px] border-bg_gray_light h-[88px] top-0">
          <div className="flex flex-col items-start">
            <p className="text-lg text-white">Buy</p>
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
          <div className="flex flex-col gap-4">

            {/* Check Duplicates */}
            <div className="flex flex-row justify-between items-end w-[600px]">
              <p className="text-white">Check Duplicates</p>
              <div className="flex flex-row gap-4 justify-between items-center w-[350px]">
                
                <div className="flex flex-row justify-between items-center w-[100px] gap-2">
                  <button
                    onClick={() =>
                      setTmpSetting({
                        ...tmpSetting,
                        duplicates: {
                          enabled: !tmpSetting.duplicates.enabled,
                        },
                      })
                    }
                    className={`relative w-12 h-[30px] rounded-full transition-colors duration-300 focus:outline-none ${
                      tmpSetting.duplicates.enabled
                        ? "bg-primary_light_400"
                        : "bg-bg_gray_light"
                    }`}
                  >
                    <div
                      className={`absolute w-[24px] h-[24px] bg-white rounded-full transition-transform duration-300 transform ${
                        tmpSetting.duplicates.enabled
                          ? "translate-x-0"
                          : "-translate-x-4"
                      } top-[1px]`}
                    />
                  </button>
                  <p className="text-base text-white">
                    {tmpSetting.duplicates.enabled ? "ON" : "OFF"}
                  </p>
                </div>
              </div>
            </div>

            {/* Market Cap */}
            <div className="flex flex-row justify-between items-end w-[600px]">
              <p className="text-white">Market Cap(USD)</p>
              <div className="flex flex-row gap-4 justify-between items-center w-[350px]">
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={tmpSetting.marketCap.min}
                    onChange={(e) =>
                      setTmpSetting({
                        ...tmpSetting,
                        marketCap: {
                          ...tmpSetting.marketCap,
                          min: parseInt(e.target.value),
                        },
                      })
                    }
                    className="account-input-style !pr-2 !pl-2 text-right text-xs text-white !w-[120px]"
                    min={0}
                  />
                  <input
                    type="number"
                    value={tmpSetting.marketCap.max}
                    onChange={(e) =>
                      setTmpSetting({
                        ...tmpSetting,
                        marketCap: {
                          ...tmpSetting.marketCap,
                          max: parseInt(e.target.value),
                        },
                      })
                    }
                    className="account-input-style !pr-2 !pl-2 text-right text-xs text-white !w-[120px]"
                    min={0}
                  />
                </div>
                <div className="flex flex-row justify-between items-center w-[100px] gap-2">
                  <button
                    onClick={() =>
                      setTmpSetting({
                        ...tmpSetting,
                        marketCap: {
                          ...tmpSetting.marketCap,
                          enabled: !tmpSetting.marketCap.enabled,
                        },
                      })
                    }
                    className={`relative w-12 h-[30px] rounded-full transition-colors duration-300 focus:outline-none ${
                      tmpSetting.marketCap.enabled
                        ? "bg-primary_light_400"
                        : "bg-bg_gray_light"
                    }`}
                  >
                    <div
                      className={`absolute w-[24px] h-[24px] bg-white rounded-full transition-transform duration-300 transform ${
                        tmpSetting.marketCap.enabled
                          ? "translate-x-0"
                          : "-translate-x-4"
                      } top-[1px]`}
                    />
                  </button>
                  <p className="text-base text-white">
                    {tmpSetting.marketCap.enabled ? "ON" : "OFF"}
                  </p>
                </div>
              </div>
            </div>

            {/*age */}
            <div className="flex flex-row justify-between items-end w-[600px]">
              <p className="text-white">Age(from, to) sec</p>
              <div className="flex flex-row gap-4 justify-between items-center w-[350px]">
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={tmpSetting.age.start}
                    onChange={(e) =>
                      setTmpSetting({
                        ...tmpSetting,
                        age: {
                          ...tmpSetting.age,
                          start: parseInt(e.target.value),
                        },
                      })
                    }
                    className="account-input-style !pr-2 !pl-2 text-right text-xs text-white !w-[120px]"
                    min={0}
                  />
                  <input
                    type="number"
                    value={tmpSetting.age.end}
                    onChange={(e) =>
                      setTmpSetting({
                        ...tmpSetting,
                        age: {
                          ...tmpSetting.age,
                          end: parseInt(e.target.value),
                        },
                      })
                    }
                    className="account-input-style !pr-2 !pl-2 text-right text-xs text-white !w-[120px]"
                    min={1}
                  />
                </div>
                <div className="flex flex-row justify-between items-center w-[100px] gap-2">
                  <button
                    onClick={() =>
                      setTmpSetting({
                        ...tmpSetting,
                        age: {
                          ...tmpSetting.age,
                          enabled: !tmpSetting.age.enabled,
                        },
                      })
                    }
                    className={`relative w-12 h-[30px] rounded-full transition-colors duration-300 focus:outline-none ${
                      tmpSetting.age.enabled
                        ? "bg-primary_light_400"
                        : "bg-bg_gray_light"
                    }`}
                  >
                    <div
                      className={`absolute w-[24px] h-[24px] bg-white rounded-full transition-transform duration-300 transform ${
                        tmpSetting.age.enabled
                          ? "translate-x-0"
                          : "-translate-x-4"
                      } top-[1px]`}
                    />
                  </button>
                  <p className="text-base text-white">
                    {tmpSetting.age.enabled ? "ON" : "OFF"}
                  </p>
                </div>
              </div>
            </div>


            {/* Dev buy amount */}
            <div className="flex flex-row justify-between items-end w-[600px]">
              <p className="text-white">Max Dev Buy Amount (SOL)</p>
              <div className="flex flex-row gap-4 justify-between items-center w-[350px]">
                <input
                  type="number"
                  value={tmpSetting.maxDevBuyAmount.value}
                  onChange={(e) =>
                    setTmpSetting({
                      ...tmpSetting,
                      maxDevBuyAmount: {
                        ...tmpSetting.maxDevBuyAmount,
                        value: parseInt(e.target.value),
                      },
                    })
                  }
                  className="account-input-style !pr-2 !pl-2 text-right text-xs text-white !w-[250px]"
                  min={0}
                />
                <div className="flex flex-row justify-between items-center w-[86px]">
                  <button
                    onClick={() =>
                      setTmpSetting({
                        ...tmpSetting,
                        maxDevBuyAmount: {
                          ...tmpSetting.maxDevBuyAmount,
                          enabled: !tmpSetting.maxDevBuyAmount.enabled,
                        },
                      })
                    }
                    className={`relative w-12 h-[30px] rounded-full transition-colors duration-300 focus:outline-none ${
                      tmpSetting.maxDevBuyAmount.enabled
                        ? "bg-primary_light_400"
                        : "bg-bg_gray_light"
                    }`}
                  >
                    <div
                      className={`absolute w-[24px] h-[24px] bg-white rounded-full transition-transform duration-300 transform ${
                        tmpSetting.maxDevBuyAmount.enabled
                          ? "translate-x-0"
                          : "-translate-x-4"
                      } top-[1px]`}
                    />
                  </button>
                  <p className="text-base text-white">
                    {tmpSetting.maxDevBuyAmount.enabled ? "ON" : "OFF"}
                  </p>
                </div>
              </div>
            </div>

            {/* Dev holding amount */}
            <div className="flex flex-row justify-between items-end w-[600px]">
              <p className="text-white">Max Dev Holding Amount (%)</p>
              <div className="flex flex-row gap-4 justify-between items-center w-[350px]">
                <input
                  type="number"
                  value={tmpSetting.maxDevHoldingAmount.value}
                  onChange={(e) =>
                    setTmpSetting({
                      ...tmpSetting,
                      maxDevHoldingAmount: {
                        ...tmpSetting.maxDevHoldingAmount,
                        value: parseInt(e.target.value),
                      },
                    })
                  }
                  className="account-input-style !pr-2 !pl-2 text-right text-xs text-white !w-[250px]"
                  min={0}
                  max={100}
                />
                <div className="flex flex-row justify-between items-center w-[86px]">
                  <button
                    onClick={() =>
                      setTmpSetting({
                        ...tmpSetting,
                        maxDevHoldingAmount: {
                          ...tmpSetting.maxDevHoldingAmount,
                          enabled: !tmpSetting.maxDevHoldingAmount.enabled,
                        },
                      })
                    }
                    className={`relative w-12 h-[30px] rounded-full transition-colors duration-300 focus:outline-none ${
                      tmpSetting.maxDevHoldingAmount.enabled
                        ? "bg-primary_light_400"
                        : "bg-bg_gray_light"
                    }`}
                  >
                    <div
                      className={`absolute w-[24px] h-[24px] bg-white rounded-full transition-transform duration-300 transform ${
                        tmpSetting.maxDevHoldingAmount.enabled
                          ? "translate-x-0"
                          : "-translate-x-4"
                      } top-[1px]`}
                    />
                  </button>
                  <p className="text-base text-white">
                    {tmpSetting.maxDevHoldingAmount.enabled ? "ON" : "OFF"}
                  </p>
                </div>
              </div>
            </div>

            {/* Holders */}
            <div className="flex flex-row justify-between items-end w-[600px]">
              <p className="text-white">Min Holders</p>
              <div className="flex flex-row gap-4 justify-between items-center w-[350px]">
                <input
                  type="number"
                  value={tmpSetting.holders.value}
                  onChange={(e) =>
                    setTmpSetting({
                      ...tmpSetting,
                      holders: {
                        ...tmpSetting.holders,
                        value: parseInt(e.target.value),
                      },
                    })
                  }
                  className="account-input-style !pr-2 !pl-2 text-right text-xs text-white !w-[250px]"
                  min={0}
                />
                <div className="flex flex-row justify-between items-center w-[86px]">
                  <button
                    onClick={() =>
                      setTmpSetting({
                        ...tmpSetting,
                        holders: {
                          ...tmpSetting.holders,
                          enabled: !tmpSetting.holders.enabled,
                        },
                      })
                    }
                    className={`relative w-12 h-[30px] rounded-full transition-colors duration-300 focus:outline-none ${
                      tmpSetting.holders.enabled
                        ? "bg-primary_light_400"
                        : "bg-bg_gray_light"
                    }`}
                  >
                    <div
                      className={`absolute w-[24px] h-[24px] bg-white rounded-full transition-transform duration-300 transform ${
                        tmpSetting.holders.enabled
                          ? "translate-x-0"
                          : "-translate-x-4"
                      } top-[1px]`}
                    />
                  </button>
                  <p className="text-base text-white">
                    {tmpSetting.holders.enabled ? "ON" : "OFF"}
                  </p>
                </div>
              </div>
            </div>

            {/* Last Minute Txns */}
            <div className="flex flex-row justify-between items-end w-[600px]">
              <p className="text-white">Min 1h Txns</p>
              <div className="flex flex-row gap-4 justify-between items-center w-[350px]">
                <input
                  type="number"
                  value={tmpSetting.lastMinuteTxns.value}
                  onChange={(e) =>
                    setTmpSetting({
                      ...tmpSetting,
                      lastMinuteTxns: {
                        ...tmpSetting.lastMinuteTxns,
                        value: parseInt(e.target.value),
                      },
                    })
                  }
                  className="account-input-style !pr-2 !pl-2 text-right text-xs text-white !w-[250px]"
                  min={0}
                />
                <div className="flex flex-row justify-between items-center w-[86px]">
                  <button
                    onClick={() =>
                      setTmpSetting({
                        ...tmpSetting,
                        lastMinuteTxns: {
                          ...tmpSetting.lastMinuteTxns,
                          enabled: !tmpSetting.lastMinuteTxns.enabled,
                        },
                      })
                    }
                    className={`relative w-12 h-[30px] rounded-full transition-colors duration-300 focus:outline-none ${
                      tmpSetting.lastMinuteTxns.enabled
                        ? "bg-primary_light_400"
                        : "bg-bg_gray_light"
                    }`}
                  >
                    <div
                      className={`absolute w-[24px] h-[24px] bg-white rounded-full transition-transform duration-300 transform ${
                        tmpSetting.lastMinuteTxns.enabled
                          ? "translate-x-0"
                          : "-translate-x-4"
                      } top-[1px]`}
                    />
                  </button>
                  <p className="text-base text-white">
                    {tmpSetting.lastMinuteTxns.enabled ? "ON" : "OFF"}
                  </p>
                </div>
              </div>
            </div>
            {/* Last hour Volume */}
            <div className="flex flex-row justify-between items-end w-[600px]">
              <p className="text-white">Min Volume 1h ($)</p>
              <div className="flex flex-row gap-4 justify-between items-center w-[350px]">
                <input
                  type="number"
                  value={tmpSetting.lastHourVolume.value}
                  onChange={(e) =>
                    setTmpSetting({
                      ...tmpSetting,
                      lastHourVolume: {
                        ...tmpSetting.lastHourVolume,
                        value: parseInt(e.target.value),
                      },
                    })
                  }
                  className="account-input-style !pr-2 !pl-2 text-right text-xs text-white !w-[250px]"
                  min={0}
                />
                <div className="flex flex-row justify-between items-center w-[86px]">
                  <button
                    onClick={() =>
                      setTmpSetting({
                        ...tmpSetting,
                        lastHourVolume: {
                          ...tmpSetting.lastHourVolume,
                          enabled: !tmpSetting.lastHourVolume.enabled,
                        },
                      })
                    }
                    className={`relative w-12 h-[30px] rounded-full transition-colors duration-300 focus:outline-none ${
                      tmpSetting.lastHourVolume.enabled
                        ? "bg-primary_light_400"
                        : "bg-bg_gray_light"
                    }`}
                  >
                    <div
                      className={`absolute w-[24px] h-[24px] bg-white rounded-full transition-transform duration-300 transform ${
                        tmpSetting.lastHourVolume.enabled
                          ? "translate-x-0"
                          : "-translate-x-4"
                      } top-[1px]`}
                    />
                  </button>
                  <p className="text-base text-white">
                    {tmpSetting.lastHourVolume.enabled ? "ON" : "OFF"}
                  </p>
                </div>
              </div>
            </div>
            {/* Max Gas Price */}
            <div className="flex flex-row justify-between items-end w-[600px]">
              <p className="text-white">Max Gas Price (SOL)</p>
              <div className="flex flex-row gap-4 justify-between items-center w-[350px]">
                <input
                  type="number"
                  value={tmpSetting.maxGasPrice}
                  onChange={(e) =>
                    setTmpSetting({
                      ...tmpSetting,
                      maxGasPrice: parseFloat(e.target.value),
                    })
                  }
                  className="account-input-style !pr-2 !pl-2 text-right text-xs text-white !w-[250px]"
                  min={1e-8}
                />
              </div>
            </div>

            {/* Slippage */}
            <div className="flex flex-row justify-between items-end w-[600px]">
              <p className="text-white">Slippage (%)</p>
              <div className="flex flex-row gap-4 justify-between items-center w-[350px]">
                <input
                  type="number"
                  value={tmpSetting.slippage}
                  max={100}
                  onChange={(e) =>
                    setTmpSetting({
                      ...tmpSetting,
                      slippage: parseFloat(e.target.value),
                    })
                  }
                  className="account-input-style !pr-2 !pl-2 text-right text-xs text-white !w-[250px]"
                  min={0.1}
                />
              </div>
            </div>

            {/* Jito Tip Amount */}
            <div className="flex flex-row justify-between items-end w-[600px]">
              <p className="text-white">Jito Tip Amount (SOL)</p>
              <div className="flex flex-row gap-4 justify-between items-center w-[350px]">
                <input
                  type="number"
                  value={tmpSetting.jitoTipAmount}
                  onChange={(e) =>
                    setTmpSetting({
                      ...tmpSetting,
                      jitoTipAmount: parseFloat(e.target.value),
                    })
                  }
                  className="account-input-style !pr-2 !pl-2 text-right text-xs text-white !w-[250px]"
                  min={0.0001}
                />
              </div>
            </div>

            {/* Investment per Token */}
            <div className="flex flex-row justify-between items-end w-[600px]">
              <p className="text-white">Investment per Token (SOL)</p>
              <div className="flex flex-row gap-4 justify-between items-center w-[350px]">
                <input
                  type="number"
                  value={tmpSetting.investmentPerToken}
                  onChange={(e) =>
                    setTmpSetting({
                      ...tmpSetting,
                      investmentPerToken: parseFloat(e.target.value),
                    })
                  }
                  className="account-input-style !pr-2 !pl-2 text-right text-xs text-white !w-[250px]"
                  min={1e-8}
                />
              </div>
            </div>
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
    </>
  );
};
