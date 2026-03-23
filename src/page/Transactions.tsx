import { useEffect, useState } from "react";
import { TransactionIcon } from "../assets";
import { Pagination } from "../components/Pagination/pagination";
import { TitleBox } from "../components/TitleBox";
import { ToolBox } from "../components/txns/ToolBox";
import { TxnTable } from "../components/txns/TxnTable";
import api from "../utils/api";
import { setError, setTransactions } from "../store/reducers/txSlice";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import { useSearch } from "../hooks/useDebounce";
import { SortConfig, SortField } from "../types";
import { TX_FETCH_CYCLE } from "../config";
import { setLoading } from "../store/reducers/loadingSlice";
import { CustomLoading } from "../components/Loading/CustomLoading";

export const Transactions = () => {
  const dispatch = useDispatch();
  const { transactions } = useSelector(
    (state: RootState) => state.transactions
  );

  const [currentPage, setCurrentPage] = useState(1);
  const [pageUnit, setPageUnit] = useState(10); // 10, 20, 50
  const [totalPages, setTotalPages] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const { searchTerm, setSearchTerm } = useSearch("");
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    field: "",
    order: "desc",
  });
  const [startDate, setStartDate] = useState<Date | undefined>(undefined);
  const [endDate, setEndDate] = useState<Date | undefined>(undefined);
  const fetchTokens = async () => {
    try {
      const offset = (currentPage - 1) * pageUnit;

      let url = `/transactions/?limit=${pageUnit}&offset=${offset}`;

      if (searchTerm.trim()) url += `&search=${searchTerm}`;
      if (sortConfig.field.trim())
        url += `&sort_field=${sortConfig.field}&sort_order=${sortConfig.order}`;
      if (startDate && endDate) {
        let start = startDate.getTime();
        let end = endDate.getTime();
        end += 86400000;
        url += `&start_date=${start}&end_date=${end}`;
      }

      const response = await api.get(url);
      setTotalCount(response.data.total);
      setTotalPages(Math.ceil(response.data.total / pageUnit));
      dispatch(setTransactions(response.data.data));
    } catch (err: any) {
      dispatch(setError(err.message));
    }finally {
      if (initialLoad) {
        setInitialLoad(false);
        dispatch(setLoading(false));
      }
    }
  };
  const loading = useSelector((state: RootState) => state.loading.isLoading);
  const [initialLoad, setInitialLoad] = useState(true);

  useEffect(() => {
    if (initialLoad) {
      dispatch(setLoading(true));
    }
    fetchTokens();
    const interval = setInterval(() => {
      fetchTokens();
    }, TX_FETCH_CYCLE);
    return () => clearInterval(interval);
  }, [currentPage, pageUnit, searchTerm, startDate, endDate, sortConfig]);

  const handleSort = (field: SortField) => {
    setSortConfig((prev) => ({
      field,
      order: prev.field === field && prev.order === "desc" ? "asc" : "desc",
    }));
  };

  return (
    <>
      <div className="flex flex-col flex-1 overflow-y-auto h-full bg-bg_gray">
        <TitleBox
          title="Transaction"
          icon={<TransactionIcon />}
          keyword={searchTerm}
          setKeyword={setSearchTerm}
        />
        <ToolBox
          startDate={startDate}
          endDate={endDate}
          setStartDate={setStartDate}
          setEndDate={setEndDate}
        />
        <TxnTable
          txns={transactions}
          sortConfig={sortConfig}
          handleSort={handleSort}
        />
        <Pagination
          totaldata={totalCount}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalPages={totalPages}
          pageUnit={pageUnit}
          setPageUnit={setPageUnit}
        />
      </div>
      {loading && <CustomLoading />}
    </>
  );
};
