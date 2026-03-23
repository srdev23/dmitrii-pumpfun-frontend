import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, Transition } from "@headlessui/react";
import { Fragment } from "react";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
import {
  TransactionIcon,
  DropDownIcon,
  SettingsIcon,
  AssetsIcon,
  ExitIcon,
  DashboardIcon,
} from "../../assets";
import api from "../../utils/api";
import { useAuth } from "../../context/Auth";
import { RootState } from "../../store";
import { PUMPFUN_IMG } from "../../config";

const navigation = [
  { name: "Transaction", href: "/transaction", icon: <TransactionIcon /> },
  { name: "Assets", href: "/assets", icon: <AssetsIcon /> },
  { name: "Tokens", href: "/tokenlist", icon: <DashboardIcon /> },
  { name: "Settings", href: "/settings", icon: <SettingsIcon /> },
];

export default function Header() {
  const location = useLocation();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const userData = useSelector((state: RootState) => state.user);

  const handleLogout = () => {
    logout();
    toast.success("Logout successful");
    api
      .post("/auth/logout")
      .then((res) => {
        if (res.status === 200) {
          navigate("/signin");
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const UserBtns = [
    {
      title: "Exit",
      icon: <ExitIcon />,
      action: handleLogout,
    },
  ];

  return (
    <div className="flex w-full items-center justify-between mb-3 h-[60px] bg-bg_black">
      <div
        className="flex flex-row gap-2 mt-2 items-center text-white hover:cursor-pointer"
        onClick={() => navigate("/")}
      >
        <img
          src={PUMPFUN_IMG}
          alt="raydium Fun Logo"
          className="w-8 h-8 object-contain"
        />
        <p className="hidden lg:block">Pumpfun Bot</p>
      </div>

      <div className="justify-between w-[150px] sm:w-[200px] lg:w-[505px] h-[40px] flex">
        {navigation && navigation.map((item) => (
          <Link
            key={item.name}
            to={item.href}
            className={`px-4 inline-flex text-sm text-secondary_light_300 w-[200px] hover:text-white transition-all duration-1000 ease-out text-center items-center gap-2 justify-center ${
              location.pathname.includes(item.href)
                ? "bg-primary_dark_700 shadow-[inset_0_-3px_5px_1px_#F6F7FA33] rounded-md"
                : ""
            }`}
          >
            {item.icon}
            <div className="hidden lg:flex">{item.name}</div>
          </Link>
        ))}
      </div>

      <Menu as="div" className="relative">
        {({ open }) => (
          <>
            <Menu.Button
              className={`h-[40px] rounded-md ${
                open ? "bg-bg_gray" : "bg-[#17172E]"
              } flex flex-row items-center p-2 hover:cursor-pointer transition duration-300 focus:outline-none hover:outline-none`}
            >
              <img
                src={PUMPFUN_IMG}
                alt="Raydium Fun Logo"
                className="w-6 h-6 object-contain mr-2"
              />
              <div className="hidden md:flex flex-col items-start mr-[16px]">
                <p className="text-md text-secondary_light_400 hover:text-white">
                  {userData.email || "email@example.com"}
                </p>
              </div>
              <div className="hover:cursor-pointer hover:scale-125">
                <DropDownIcon />
              </div>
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
              <Menu.Items className="absolute right-0 w-[180px] z-50 bg-bg_gray border border-secondary_dark_600 shadow-[-10px_20px_15px_10px_#04070E55] rounded-lg transition duration-300 translate-y-[10px]  p-1">
                {UserBtns && UserBtns.map((btn, idx) => (
                  <Menu.Item key={idx}>
                    {() => (
                      <div
                        className="flex flex-row items-center gap-3 text-sm p-2 cursor-pointer hover:bg-secondary_dark_900 rounded-md text-start h-[52px] text-secondary_light_100 group"
                        onClick={btn.action}
                      >
                        <div className="p-2 rounded-md bg-bg_gray_light group-hover:bg-primary_dark_700 transition duration-300 ease-in-out">
                          {btn.icon}
                        </div>
                        {btn.title}
                      </div>
                    )}
                  </Menu.Item>
                ))}
              </Menu.Items>
            </Transition>
          </>
        )}
      </Menu>
    </div>
  );
}
