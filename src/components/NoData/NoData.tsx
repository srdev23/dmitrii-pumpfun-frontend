import { EmptyIcon } from "../../assets";

export const NoData = () => {
  return (
    <div className="flex flex-col flex-1 items-center justify-center p-8 text-center gap-4">
      <EmptyIcon />
      <p className="text-gray-300 text-sm">There is no data on this page.</p>
    </div>
  );
};
