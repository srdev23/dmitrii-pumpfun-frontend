import { NextIcon, PreviousIcon } from "../../assets";
import { PageUnitDropdown } from "./PageUnitDropdown";

interface PaginationProps {
  totaldata: number;
  currentPage: number;
  setCurrentPage: (page: number) => void;
  totalPages: number;
  pageUnit: number;
  setPageUnit: (pageUnit: number) => void;
  showZero?: boolean;
  setShowZero?: (showZero: boolean) => void;
  pageUnits?: number[];
}

export const Pagination = ({
  totaldata,
  currentPage,
  setCurrentPage,
  totalPages,
  pageUnit,
  setPageUnit,
  showZero,
  setShowZero,
  pageUnits = [10, 20, 50], // Default value if not provided
}: PaginationProps) => {
  const getPageNumbers = () => {
    const maxVisible = 4;
    const pages: (number | string)[] = [];
    if (totalPages <= maxVisible) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    pages.push(1);
    let start = Math.max(
      2,
      Math.min(
        currentPage - Math.floor(maxVisible / 2) + 1,
        totalPages - maxVisible + 2
      )
    );
    let end = Math.min(totalPages - 1, start + maxVisible - 3);
    if (start > 2) pages.push("...");

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }
    if (end < totalPages - 1) pages.push("...");
    pages.push(totalPages);

    return pages;
  };

  return (
    <div className="flex items-center justify-between my-4 px-[30px]">
      <div className="flex flex-row gap-10 items-center">
        <div className=" flex items-center justify-start">
          <div
            onClick={() => currentPage !== 1 && setCurrentPage(currentPage - 1)}
            className={`flex flex-row gap-2 items-center justify-center px-2 rounded-lg border-[1px] w-[32px] h-[32px] mr-[24px] border-secondary_default ${
              currentPage === 1
                ? "opacity-50 cursor-not-allowed"
                : "hover:cursor-pointer hover:bg-primary_dark_700 transition duration-300 ease-in-out"
            }`}
          >
            <PreviousIcon />
          </div>

          {getPageNumbers() && getPageNumbers().map((pageNum, idx) => (
            <div
              key={idx}
              onClick={() =>
                pageNum !== "..." && typeof pageNum === "number"
                  ? setCurrentPage(pageNum)
                  : undefined
              }
              className={`
            w-[32px] h-[32px] rounded-lg text-center justify-center items-center flex
            ${typeof pageNum === "number" ? "hover:bg-secondary_dark_500" : ""}
            ${
              Number(pageNum) === Number(currentPage)
                ? "bg-secondary_default"
                : " text-gray-700"
            }
            ${pageNum === "..." ? "cursor-default" : "cursor-pointer"}
          `}
            >
              {pageNum}
            </div>
          ))}

          <div
            onClick={() =>
              currentPage !== totalPages && setCurrentPage(currentPage + 1)
            }
            className={`flex flex-row gap-2 items-center justify-center px-2 rounded-lg border-[1px] w-[32px] h-[32px] ml-[24px] border-secondary_default ${
              currentPage === totalPages
                ? "opacity-50 cursor-not-allowed"
                : "hover:cursor-pointer hover:bg-primary_dark_700 transition duration-300 ease-in-out"
            }`}
          >
            <NextIcon />
          </div>
        </div>

        {setShowZero && (
          <div className="flex items-center gap-4 h-[30px]">
            <button
              onClick={() => setShowZero(!showZero)}
              className={`relative w-12 h-[30px] rounded-full transition-colors duration-300 focus:outline-none
          ${showZero ? "bg-primary_light_400" : "bg-bg_gray_light"}`}
            >
              <div
                className={`absolute w-[24px] h-[24px] bg-white rounded-full transition-transform duration-300 transform
            ${showZero ? "translate-x-0" : "-translate-x-4"} top-[1px]`}
              />
            </button>

            <p className="text-base text-color_gray_light">
              Hide Zero Balances
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-row gap-4 items-center">
        <p className="hidden md:block text-xs text-[#6C7278]">
          Showing {(currentPage - 1) * pageUnit + 1} to{" "}
          {Math.min(pageUnit * currentPage, totaldata)}
          of {totaldata} entries
        </p>
        <PageUnitDropdown
          options={pageUnits}
          selected={pageUnit}
          onSelect={setPageUnit}
          setCurrentPage={setCurrentPage}
        />
      </div>
    </div>
  );
};
