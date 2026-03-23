import { SingleCalendarPicker } from "./SingleCalendarPicker";
import { ExportIcon } from "../../assets";
import { SingleCalendarPickerProps } from "../../types";
import { Fragment, useState } from "react";
import { Dialog, Transition } from "@headlessui/react";
import * as XLSX from "xlsx";
import api from "../../utils/api";
import { formatNumber } from "../../utils/utils";
import { EXPORT_FILE_NAME } from "../../config";
import { toast } from "react-toastify";
import { ITxn } from "../../types/txns/txns";

export const ToolBox: React.FC<SingleCalendarPickerProps> = ({
  startDate,
  endDate,
  setStartDate,
  setEndDate,
}) => {
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  const handleExport = async () => {
    await exportToExcel();
    setIsExportModalOpen(false);
  };

  const exportToExcel = async () => {
    const response = await api.get("/transactions/getall");
    const totalTxs: ITxn[] = response.data;
    if (totalTxs?.length === 0) {
      toast.error("There is no data to export.");
      return;
    }
    const worksheet = XLSX.utils.json_to_sheet(
      totalTxs && totalTxs.map((item: ITxn) => ({
        "Transaction Hash": item.txHash,
        "Contract Address": item.mint,
        "Token Name": item.tokenName,
        "Token Symbol": item.tokenSymbol,
        Side: item.swap,
        "Swap Price, $": formatNumber(item.swapPrice_usd),
        "Token Amount": formatNumber(item.swapAmount),
        "Jito Tip, $": formatNumber(item.swapFee_usd),
        "Side Market Cap, $": formatNumber(item.swapMC_usd),
      }))
    );

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Transactions");
    XLSX.writeFile(workbook, `${EXPORT_FILE_NAME}.xlsx`);
    toast.success("Export successful");
  };

  return (
    <>
      <div className="flex flex-row justify-between items-center gap-5 px-[30px] my-[24px]">
        <div className="flex flex-row justify-start items-center gap-5">
          <SingleCalendarPicker
            startDate={startDate}
            endDate={endDate}
            setStartDate={setStartDate}
            setEndDate={setEndDate}
          />
        </div>
        <div
          className="px-2 lg:w-[127px] h-[36px] flex items-center gap-2 justify-center bg-primary_dark_700 shadow-[inset_0_0px_30px_10px_#F6F7FA33] rounded-md hover:cursor-pointer hover:bg-primary_dark_900 transition duration-300 ease-in-out"
          onClick={() => setIsExportModalOpen(true)}
        >
          <ExportIcon />
          <p className="hidden lg:block text-sm text-white font-bold">Export</p>
        </div>
      </div>

      <Transition appear show={isExportModalOpen} as={Fragment}>
        <Dialog
          as="div"
          className="relative z-50"
          onClose={() => setIsExportModalOpen(false)}
        >
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black bg-opacity-50" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-lg bg-secondary_dark_500 p-6 text-left align-middle shadow-xl transition-all">
                  <Dialog.Title
                    as="h3"
                    className="text-lg font-medium leading-6 text-white"
                  >
                    Export Confirmation
                  </Dialog.Title>
                  <div className="mt-2">
                    <p className="text-sm text-secondary_light_400">
                      Do you want to export the transaction data to Excel?
                    </p>
                  </div>

                  <div className="mt-4 flex justify-end gap-3">
                    <button
                      type="button"
                      className="text-white px-4 py-2 text-sm bg-secondary_dark_600 hover:bg-secondary_dark_700 rounded-md transition-colors"
                      onClick={() => setIsExportModalOpen(false)}
                    >
                      No
                    </button>
                    <button
                      type="button"
                      className="text-white px-4 py-2 text-sm bg-primary_dark_700 hover:bg-primary_dark_600 rounded-md transition-colors"
                      onClick={handleExport}
                    >
                      Yes
                    </button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
};
