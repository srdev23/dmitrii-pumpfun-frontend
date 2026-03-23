import { Menu, Transition } from "@headlessui/react";
import { Fragment } from "react";
import { AlertIcon } from "../assets";
import { IAlertMsg } from "../types";
import { copyToClipboard, getTimeDelta, shortenAddress } from "../utils/utils";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import api from "../utils/api";
import { clearAlerts, removeOneAlert } from "../store/reducers/alertSlice";
// import { RootState } from "../store";

const alertSizeFormat = (number: number) => {
  if (number >= 100) return "...";
  else return number;
};
export const AlertBox = () => {
  const dispatch = useDispatch();
  const alerts = useSelector((state: RootState) => state.alerts.alerts);
  const handleAlertClick = async (id: number) => {
    try {
      const response = await api.post("/transactions/mark-read", { id: id });
      if (response.status === 200) {
        dispatch(removeOneAlert(id));
      }
    } catch (error) {
      console.error("Failed to mark alert as read:", error);
    }
  };
  const handleClearAll = async () => {
    try {
      const response = await api.post("/transactions/mark-all-read");
      if (response.status === 200) {
        dispatch(clearAlerts());
        toast.success("Clear all alerts.");
      }
    } catch (error) {
      console.error("Failed to mark all alerts as read:", error);
    }
  };
  return (
    <Menu as="div" className="relative z-50">
      <Menu.Button className="border-[1px] bg-bg_gray border-bg_gray_light rounded-md h-[36px] text-center items-center flex justify-center px-2 gap-2 shadow-[inset_0_-7px_20px_2px_#F6F7FA22] focus:outline-none hover:cursor-pointer hover:bg-primary_dark_700 transition duration-300 ease-in-out">
        <AlertIcon />
      </Menu.Button>

      <Transition
        as={Fragment}
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 scale-95"
        enterTo="transform opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 scale-100"
        leaveTo="transform opacity-0 scale-95"
      >
        <Menu.Items className="absolute -right-0 mt-2 w-96 origin-top-right rounded-md bg-secondary_dark_500 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none border-[1px] border-bg_gray_light">
          <div className="max-h-[500px] overflow-y-auto">
            <div className="px-1 py-1">
              {alerts && alerts.length > 0 ? (
                alerts.map((alert: IAlertMsg, index: number) => (
                  <Menu.Item key={index}>
                    {({ active }) => (
                      <div className={`${active ? "bg-bg_gray" : "" } flex flex-row items-start gap-3 rounded-md px-4 py-2 cursor-pointer relative`}>
                        {/* Close icon in top right */}
                        <div
                          className="absolute top-1 right-2 cursor-pointer hover:text-white hover:scale-150"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAlertClick(alert._id);
                          }}
                        >
                          x{" "}
                        </div>

                        <img
                          src={alert.imageUrl}
                          alt={alert.title}
                          className="w-8 h-8 rounded-full mt-1"
                        />

                        <div className="flex flex-col items-start w-full">
                          <div className="flex-1">
                            <div className="flex flex-row text-center items-center">
                              <p className="text-sm font-medium text-start pr-2">
                                {alert.title}
                              </p>
                              <p
                                className="text-xxs hover:underline hover:text-blue-400"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  copyToClipboard(alert.link);
                                }}
                              >
                                ({shortenAddress(alert.link)})
                              </p>
                            </div>
                            <p className="text-xs text-gray-400 text-start">
                              {alert.content}
                            </p>
                          </div>

                          <div className="flex justify-end items-center w-full">
                            <span className="text-xxs text-gray-400">
                              {getTimeDelta(alert.time)}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </Menu.Item>
                ))
              ) : (
                <p className="py-4">There is no new alert</p>
              )}
            </div>
          </div>
          <div className="border-t border-gray-700">
            <div
              className="w-full text-center text-sm text-gray-400 hover:text-white transition-colors duration-200 py-2 hover:cursor-pointer"
              onClick={handleClearAll}
            >
              Clear All
            </div>
          </div>
        </Menu.Items>
      </Transition>
      {alerts?.length > 0 && (
        <div className="absolute -translate-y-[10px] translate-x-[5px] right-0 font-bold bg-red-600 w-[20px] h-[20px] rounded-md text-center items-center justify-center flex hover:cursor-pointer">
          <p className="text-white text-xs">{alertSizeFormat(alerts?.length)}</p>
        </div>
      )}
    </Menu>
  );
};
