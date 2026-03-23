import { Navigate } from "react-router-dom";
import { AccountSettingContent } from "../../components/Settings/AccountSettingContent";
import { BuySettingContent } from "../../components/Settings/BuySettingContent";
import { MainSettingContent } from "../../components/Settings/MainSettingContent";
import { SellSettingContent } from "../../components/Settings/SellSettingContent";
import { Assets } from "../../page/Assets";
// import { Dashboard } from "../../page/Dashboard";
import { Settings } from "../../page/Settings";
import { Transactions } from "../../page/Transactions";
import { TxHistory } from "../../page/TxHistroy";
import { TokenList } from "../../page/TokenList";

export const ProtectedRouteArray = [
  // {
  //   path: "/dashboard",
  //   element: <Dashboard />,
  // },
  {
    path: "/transactions",
    element: <Transactions />,
  },
  {
    path: "/assets",
    element: <Assets />,
  },
  {
    path: "/tokenlist",
    element: <TokenList />,
  },
  {
    path: "/settings/*",
    element: <Settings />,
    children: [
      {
        path: "main",
        element: <MainSettingContent />,
      },
      {
        path: "buy",
        element: <BuySettingContent />,
      },
      {
        path: "sell",
        element: <SellSettingContent />,
      },
      {
        path: "account",
        element: <AccountSettingContent />,
      },
      {
        path: "",
        element: <Navigate to="main" replace />,
      },
    ],
  },
  {
    path: "/assets/:ca",
    element: <TxHistory />,
  },
];