import { ArrowDownIcon, ArrowUpIcon } from "../../assets";
import { MetricProps } from "../../types/metric";
import {
  formatNumber,
  MakePnlComp_PER,
  MakePnlComp_USD,
} from "../../utils/utils";

export const Metric = ({
  label,
  value,
  subValue,
  percentage,
  isTicker,
}: MetricProps) => {
  // console.log(label, subValue, percentage);
  return (
    <div className="h-[65px] md:h-[80px] lg:h-[100px] bg-[#1E1E20] rounded-md border-[1px] border-bg_gray_light hover:cursor-pointer hover:bg-bg_gray flex flex-col gap-1 p-2 md:p-4 items-start">
      <div className="text-text_dark text-xs lg:text-sm">{label}</div>
      <div className="flex flex-row items-start gap-3">
        <div className={`text-white text-lg_2 lg:text-xl font-semibold`}>
          {isTicker
            ? Number(value)
            : `${Number(value) >= 0 ? "" : "- "}$${formatNumber(
                Number(value)
              )}`}
        </div>
        {(subValue !== undefined || percentage !== undefined) && (
          <div className="flex xl:gap-2 items-center justify-left flex-col xl:flex-row">
            {percentage !== undefined && (
              <div className="flex flex-row  items-center justify-center">
                <div className="-translate-y-[1px] -translate-x-1">
                  {percentage >= 0 ? <ArrowUpIcon /> : <ArrowDownIcon />}
                </div>
                <MakePnlComp_PER value={percentage} />
              </div>
            )}
            {subValue !== undefined && (
              <MakePnlComp_USD value={subValue} isInfo={true} />
            )}
          </div>
        )}
      </div>
    </div>
  );
};
