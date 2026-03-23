import { useEffect, useState } from "react";
import api from "../../utils/api";
import { toast } from "react-toastify";
import { setIsSniping } from "../../store/reducers/botSlice";
import { useDispatch } from "react-redux";
import { MainSettingsInterface } from "../../types";
import { ActionModal } from "../ActionModal";

const initical: MainSettingsInterface = {
  isRunning: false,
  workingHours: {
    start: "05:00",
    end: "21:30",
    enabled: true,
  },
  isSniping: false,
  buyIntervalTime: 30,
  sellIntervalTime: 30,
};
export const MainSettingContent = () => {
  const dispatch = useDispatch();

  const [buySetting, setBuySetting] = useState<MainSettingsInterface>(initical);
  const [tmpSetting, setTmpSetting] = useState<MainSettingsInterface>(initical);
  const [isChange, setIsChange] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);

  useEffect(() => {
    api.get("setting/main").then((res) => {
      setTmpSetting(res.data);
      setBuySetting(res.data);
    });
  }, []);

  const handleUpdate = async () => {
    if (tmpSetting.buyIntervalTime < 2) {
      toast.error("Buy interval time must be greater than 2");
      setIsUpdateModalOpen(false);
      return;
    }
    api
      .post("setting/main", tmpSetting)
      .then((res) => {
        if (res.status === 200) {
          toast.success("Update success");
        }
      })
      .catch((err: any) => {
        toast.error(err.response.data.message || "Update failed");
        console.error(err);
      });
    setIsUpdateModalOpen(false);
    setIsChange(false);
    setBuySetting(tmpSetting);

    const { isSniping } = (await api.get("setting/main")).data;
    dispatch(setIsSniping(isSniping));
  };

  const handleCancel = () => {
    setTmpSetting(buySetting);
    setIsUpdateModalOpen(false);
  };

  useEffect(() => {
    setIsChange(JSON.stringify(tmpSetting) !== JSON.stringify(buySetting));
  }, [tmpSetting, buySetting]);
  return (
    <>
      <div className="flex flex-col flex-1">
        <div className="flex flex-row items-center justify-between p-[24px] border-b-[1px] border-bg_gray_light h-[88px]">
          <div className="flex flex-col items-start">
            <p className="text-lg text-white">General Settings</p>
          </div>
          {isChange && (
            <div className="flex flex-row gap-2 ">
              <div
                className="flex items-center justify-center rounded-md bg-bg_gray_light shadow-[inset_0_-3px_5px_1px_#F6F7FA33] p-2 h-[46px] w-[120px] hover:cursor-pointer hover:bg-primary_dark_700 transition duration-300 ease-in-out"
                onClick={() => setIsUpdateModalOpen(false)}
              >
                Cancel
              </div>
              <div
                className="flex items-center justify-center rounded-md bg-primary_dark_700 shadow-[inset_0_-3px_5px_1px_#F6F7FA33] p-2 h-[46px] w-[120px] hover:cursor-pointer hover:bg-primary_dark_800 transition duration-300 ease-in-out"
                onClick={() => setIsUpdateModalOpen(true)}
              >
                Update
              </div>
            </div>
          )}
        </div>
        <div className="flex flex-col gap-[24px] p-[24px]">
          <div className="flex flex-row items-center">
            <div className="flex flex-col items-start w-[200px]">
              <p className="text-lg text-white">Run the Bot</p>
            </div>
            <div className="flex items-center justify-between h-[30px] w-[100px]">
              <button
                onClick={() =>
                  setTmpSetting({
                    ...tmpSetting,
                    isRunning: !tmpSetting.isRunning,
                  })
                }
                className={`relative w-12 h-[30px] rounded-full transition-colors duration-300 focus:outline-none ${tmpSetting.isRunning ? "bg-primary_light_400" : "bg-bg_gray_light"}`}>
                <div className={`absolute w-[24px] h-[24px] bg-white rounded-full transition-transform duration-300 transform ${tmpSetting.isRunning ? "translate-x-0" : "-translate-x-4"} top-[1px]`}/>
              </button>

              <p className="text-base text-color_gray_light">
                {tmpSetting.isRunning ? "ON" : "OFF"}
              </p>
            </div>
          </div>
          <div className="flex flex-row items-center">
            <div className="flex flex-col items-start w-[200px]">
              <p className="text-lg text-white">Working hours (UTC)</p>
            </div>
            <div className="flex gap-4">
              <div className="flex flex-col items-start">
                <p className="text-xs text-secondary_light_300">From</p>
                <input
                  type="time"
                  value={tmpSetting.workingHours.start}
                  onChange={(e) =>
                    setTmpSetting({
                      ...tmpSetting,
                      workingHours: {
                        ...tmpSetting.workingHours,
                        start: e.target.value,
                      },
                    })
                  }
                  className="account-input-style !pr-2 !pl-2 text-right text-xs text-white !w-[160px]"
                />
              </div>
              <div className="flex flex-col items-start">
                <p className="text-xs text-secondary_light_300">To</p>
                <input
                  type="time"
                  value={tmpSetting.workingHours.end}
                  onChange={(e) =>
                    setTmpSetting({
                      ...tmpSetting,
                      workingHours: {
                        ...tmpSetting.workingHours,
                        end: e.target.value,
                      },
                    })
                  }
                  className="account-input-style !pr-2 !pl-2 text-right text-xs text-white !w-[160px]"
                />
              </div>
              <div className="flex items-center justify-center">
                <div className="flex items-center justify-between h-[30px] w-[100px]">
                  <button
                    onClick={() =>
                      setTmpSetting({
                        ...tmpSetting,
                        workingHours: {
                          ...tmpSetting.workingHours,
                          enabled: !tmpSetting.workingHours.enabled,
                        },
                      })
                    }
                    className={`relative w-12 h-[30px] rounded-full transition-colors duration-300 focus:outline-none
          ${tmpSetting.workingHours.enabled ? "bg-primary_light_400": "bg-bg_gray_light"}`}>
                    <div className={`absolute w-[24px] h-[24px] bg-white rounded-full transition-transform duration-300 transform ${tmpSetting.workingHours.enabled ? "translate-x-0" : "-translate-x-4" } top-[1px]`}/>
                  </button>

                  <p className="text-base text-color_gray_light">
                    {tmpSetting.workingHours.enabled ? "ON" : "OFF"}
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-row items-center">
            <div className="flex flex-col items-start w-[200px]">
              <p className="text-lg text-white">Buy Time Interval (s)</p>
            </div>
            <input
              type="number"
              value={tmpSetting.buyIntervalTime}
              onChange={(e) => {
                setTmpSetting({
                  ...tmpSetting,
                  buyIntervalTime: Number(e.target.value),
                });
              }}
              className="account-input-style !pr-2 !pl-2 text-right text-xs text-white !w-[160px]"
              min={0}
            />
          </div>
          {/* <div className="flex flex-row items-center">
            <div className="flex flex-col items-start w-[200px]">
              <p className="text-lg text-white">Sell Time Interval (s)</p>
            </div>
            <input
              type="number"
              value={tmpSetting.sellIntervalTime}
              onChange={(e) => {
                setTmpSetting({
                  ...tmpSetting,
                  sellIntervalTime: Number(e.target.value),
                });
              }}
              className="account-input-style !pr-2 !pl-2 text-right text-xs text-white !w-[160px]"
              min={0}
            />
          </div> */}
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
