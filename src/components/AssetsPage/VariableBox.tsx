import { CalcTable } from "../../types";
import { Metric } from "./Metric";

interface VariableBoxProps {
  calcTable: CalcTable;
}

export const VariableBox: React.FC<VariableBoxProps> = ({ calcTable }) => {
  // console.log("calcTable =>", calcTable);
  return (
    <div className="w-full py-[24px] items-center flex flex-col gap-2 justify-center px-[30px]">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 mx-auto w-full duration-1000 ease-in-out  transition-all">
        <Metric label="Total Invested" value={calcTable.totalInvested} />

        <Metric label="Revenue" value={calcTable.totalProfit} />

        <Metric label="Realised Profit" value={calcTable.realProfit} />

        <Metric label="Unrealized Profit" value={calcTable.unRealProfit} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 mx-auto w-full duration-1000 ease-in-out  transition-all">
        <Metric
            label="Total tickers invested"
            value={calcTable.totalTickers}
            isTicker={true}
          />

          <Metric
            label="Success tickers"
            value={calcTable.successTickers}
            isTicker={true}
          />

          <Metric label="Fee paid" value={calcTable.totalFeePaid} />
      </div>
    </div>
  );
};
