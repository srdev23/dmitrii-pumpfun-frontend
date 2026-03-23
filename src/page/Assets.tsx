import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import api from "../utils/api";
import { useSearch } from "../hooks/useDebounce";
import { RootState } from "../store";
import { AssetsIcon } from "../assets";
import { CalcTable, SortConfig, SortField } from "../types";
import { ASSETS_FETCH_CYCLE } from "../config";
import { setAssets, setError } from "../store/reducers/assetsSlice";
import { AssetsTable } from "../components/AssetsPage/AssetsTable";
import { VariableBox } from "../components/AssetsPage/VariableBox";
import { Pagination } from "../components/Pagination/pagination";
import { TitleBox } from "../components/TitleBox";
import { CustomLoading } from "../components/Loading/CustomLoading";
import { setLoading } from "../store/reducers/loadingSlice";

const initialCalcTable: CalcTable = {
  currentBalance: 0,
  totalProfit: 0,
  realProfit: 0,
  unRealProfit: 0,
  totalInvested: 0,
  totalTickers: 0,
  successTickers: 0,
  totalFeePaid: 0,
  currentPercent: 0,
};

export const Assets = () => {
  const dispatch = useDispatch();
  const { assets } = useSelector((state: RootState) => state.assets);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageUnit, setPageUnit] = useState(10); // 10, 20, 50
  const [totalPages, setTotalPages] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const { searchTerm, setSearchTerm } = useSearch("");
  const [sortConfig, setSortConfig] = useState<SortConfig>({
    field: "",
    order: "desc",
  });
  const [showZero, setShowZero] = useState(false);
  const [calcTable, setCalcTable] = useState<CalcTable>(initialCalcTable);
  const loading = useSelector((state: RootState) => state.loading.isLoading);
  const [initialLoad, setInitialLoad] = useState(true);

  const fetchTokens = async () => {
    try {
      const offset = (currentPage - 1) * pageUnit;

      let url = `/assets/?limit=${pageUnit}&offset=${offset}&show_zero=${showZero}`;

      if (searchTerm.trim()) url += `&search=${searchTerm}`;
      if (sortConfig.field.trim())
        url += `&sort_field=${sortConfig.field}&sort_order=${sortConfig.order}`;
      const response = await api.get(url);
      setTotalCount(response.data.total);
      setCalcTable(response.data.calcTable);
      setTotalPages(Math.ceil(response.data.total / pageUnit));
      dispatch(setAssets(response.data.data));
    } catch (err: any) {
      dispatch(setError(err.message));
    }finally {
      if (initialLoad) {
        setInitialLoad(false);
        dispatch(setLoading(false));
      }
    }
  };

  useEffect(() => {
    if (initialLoad) {
      dispatch(setLoading(true));
    }
    fetchTokens();
    const interval = setInterval(async () => {
     await fetchTokens();
    }, ASSETS_FETCH_CYCLE);
    return () => clearInterval(interval);
  }, [currentPage, pageUnit, searchTerm, sortConfig, showZero]);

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
        title="Assets"
        icon={<AssetsIcon />}
        keyword={searchTerm}
        setKeyword={setSearchTerm}
      />
      <VariableBox calcTable={calcTable} />
      <AssetsTable
        tokens={assets}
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
        showZero={showZero}
        setShowZero={setShowZero}
      />
    </div>
    {loading && <CustomLoading />}
    </>
  );
}
