import { Fragment, useEffect, useState } from "react";
import { Menu, Transition } from "@headlessui/react";
import { useSelector } from "react-redux";
import api from "../utils/api";
import { RootState } from "../store";
import { TimeBox } from "./TimeBox";
import { SearchIcon, WalletIcon } from "../assets";
import { formatNumber, shortenAddress } from "../utils/utils";
import { AlertBox } from "./AlertBox";
interface TitleBoxProps {
  title: string;
  icon: any;
  keyword?: string;
  setKeyword?: (value: string) => void;
}

export const TitleBox: React.FC<TitleBoxProps> = ({
  title,
  icon,
  keyword,
  setKeyword,
}) => {
  const [walletBalance, setWalletBalance] = useState(0);
  const [solPrice, setSolPrice] = useState(0);
  const handleWalletbtn = async () => {
    // Success notification
    await fetchWalletBalance();
  };
  useEffect(() => {
    fetchWalletBalance();
  }, []);

  const fetchWalletBalance = async () => {
    const data = await api.get("assets/wallet");
    setWalletBalance(data.data.walletBal);
    setSolPrice(data.data.solPrice);
  };

  const { walletAddress } = useSelector((state: RootState) => state.user);
  const BalanceBox = () => {
    return (
      <div className="flex flex-col items-center gap-2 z-50">
        <p className="text-lg">{formatNumber(Number(walletBalance))} SOL</p>
        <p className="text-xs">
          $ {formatNumber(Number(walletBalance) * Number(solPrice))}
        </p>
      </div>
    );
  };
  return (
    <>
      <div className="flex flex-row items-center justify-between gap-2 w-full h-[68px] px-[30px] border-b-[1px] border-bg_gray_light">
        <div className="flex flex-row items-center gap-2">
          {icon}
          {title}
        </div>
        <div className="flex flex-row items-center gap-6">
          <div className="flex items-center gap-2 pr-6 border-r-[1px] border-bg_gray_light ">
            <div className="relative">
              <input
                type="text"
                value={keyword || ""}
                onChange={(e) =>
                  setKeyword ? setKeyword(e.target.value) : null
                }
                placeholder={"Search anything..."}
                className="w-full h-[40px]  text-white placeholder-secondary_light_400 
       rounded-md pl-10 pr-4 py-2 bg-bg_gray focus:outline-none focus:ring-2 focus:ring-primary_dark_700
        transition duration-300 ease-in-out"
              />
              <div className="absolute left-3 top-1/2 -translate-y-1/2">
                <SearchIcon />
              </div>
            </div>
            <div className="hidden lg:block">
              <TimeBox />
            </div>
          </div>

          <div className="flex flex-row items-center gap-3">
            <AlertBox />

            <Menu as="div" className="relative">
              <Menu.Button
                className="border-[1px] bg-bg_gray border-bg_gray_light rounded-md h-[36px] text-center items-center flex justify-center px-2 gap-2 shadow-[inset_0_-7px_20px_2px_#F6F7FA22] focus:outline-none hover:cursor-pointer hover:bg-primary_dark_700 transition duration-300 ease-in-out"
                onClick={handleWalletbtn}
              >
                <WalletIcon />
                <p className="hidden md:block">
                  {shortenAddress(walletAddress, 9)}
                </p>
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
                <Menu.Items className="absolute right-0 mt-2 w-48 bg-secondary_dark_500 border border-secondary_dark_600 rounded-md shadow-lg p-4">
                  <BalanceBox />
                </Menu.Items>
              </Transition>
            </Menu>
          </div>
        </div>
      </div>
    </>
  );
};
