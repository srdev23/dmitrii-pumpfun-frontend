import { ToolBoxProps } from "../../types";
import { TimeToolBox } from "./TimeToolBox";

export const ToolBox = ({ during, setDuring }: ToolBoxProps) => {
  return (
    <>
      <div className="flex flex-row justify-between items-center gap-5 px-[30px] my-[24px]">
        <TimeToolBox during={during} setDuring={setDuring} />
      </div>
    </>
  );
};
