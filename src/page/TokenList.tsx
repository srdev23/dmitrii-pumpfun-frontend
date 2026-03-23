import { useEffect, useState } from "react";
import { DashboardIcon } from "../assets";
import { TitleBox } from "../components/TitleBox";
import { useSearch } from "../hooks/useDebounce";
import { Pagination } from "../components/Pagination/pagination";
import { CustomLoading } from "../components/Loading/CustomLoading";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import { TokenListTable } from "../components/TokenList/TokenListTable";
import { ITokenList } from "../types/tokenList/tokenList";
import api from "../utils/api";
import { setError } from "../store/reducers/tokenSlice";
import { setLoading } from "../store/reducers/loadingSlice";

export const TokenList = () => {
  const loading = useSelector((state: RootState) => state.loading.isLoading);
  const dispatch = useDispatch();
  const [initialLoad, setInitialLoad] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageUnit, setPageUnit] = useState(200); // 10, 20, 50
  const [totalPages, setTotalPages] = useState(10);
  const [totalCount, setTotalCount] = useState(0);
  const { searchTerm, setSearchTerm } = useSearch("");
  const [tokenList, setTokenList] = useState<ITokenList[]>([]);
  const pageUnits = [200, 500, 1000];
  const fetchTokens = async () => {
    try {
      const offset = (currentPage - 1) * pageUnit;

      let url = `/token/?limit=${pageUnit}&offset=${offset}`;

      if (searchTerm.trim()) url += `&search=${searchTerm}`;
      const response = await api.get(url);
      setTotalCount(response.data.total);
      setTotalPages(Math.ceil(response.data.total / pageUnit));
      setTokenList(response.data.data);
    } catch (err: any) {
      dispatch(setError(err.message));
    } finally {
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
  }, [currentPage, pageUnit, searchTerm]);

  return (
    <>
      <div className="flex flex-col flex-1 overflow-y-auto h-full bg-bg_gray">
        <TitleBox
          title="Token List"
          icon={<DashboardIcon />}
          keyword={searchTerm}
          setKeyword={setSearchTerm}
        />
        <TokenListTable tokenList={tokenList} />

        <Pagination
          totaldata={totalCount}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          totalPages={totalPages}
          pageUnit={pageUnit}
          setPageUnit={setPageUnit}
          pageUnits={pageUnits}
        />
      </div>
      {loading && <CustomLoading />}
    </>
  );
};
