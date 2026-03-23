import React from "react";
import LoadingComponent from "./LoadingComponent";

export const CustomLoading: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        {/* <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-primary_dark_700"></div>
         */}
         <LoadingComponent />
        <p className="text-white text-xl">Loading...</p>
      </div>
    </div>
  );
};
