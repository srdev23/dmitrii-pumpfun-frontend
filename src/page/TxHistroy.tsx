import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../utils/api";
import { TransactionIcon } from "../assets";
import { TokenHistoryProps } from "../types";
import { TokenInfo } from "../components/TxHistroy/TokenInfo";
import { TitleBox } from "../components/TitleBox";
import { TokenHistoryTable } from "../components/TxHistroy/TxHistoryTable";
import { ASSETS_DETAIL_FETCH_CYCLE } from "../config";

export const TxHistory = () => {
  const { ca } = useParams();
  const navigate = useNavigate();
  const [tokenData, setTokenData] = useState<TokenHistoryProps>();
  const fetchData = async () => {
    try {
      const url = `/assets/${ca}`;
      const response = await api.get<{ data: TokenHistoryProps }>(url);
      if (!response.data.data) {
        navigate('/404');
        return;
      }
      setTokenData(response.data.data);
    } catch (error:any) {
      if (error.response?.status === 400) {
        navigate('/404');
        return;
      }
      console.error("Error fetching token history data:", error);
    }
  };
  useEffect(() => {
    fetchData();
    const interval = setInterval(() => {
      fetchData();
    }, ASSETS_DETAIL_FETCH_CYCLE);
    return () => clearInterval(interval);
  }, [ca]);
  return (
    <div className="flex flex-col flex-1 overflow-y-auto h-full bg-bg_gray">
      <TitleBox title={`Detail`} icon={<TransactionIcon />} />
      <TokenInfo data={tokenData} />
      <TokenHistoryTable data={tokenData} />
    </div>
  );
};
