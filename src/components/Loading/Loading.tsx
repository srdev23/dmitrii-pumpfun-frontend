import "./Loading.css";
import LoadingComponent from "./LoadingComponent";

const Loading = () => {
  return (
    <div className="flex flex-col items-center gap-20 justify-center">
      <div className="text-6xl  font-bold text-[#eeeeee] font-lilita">
        Solana Pump.fun 🚀
      </div>
      <LoadingComponent />
    </div>
  );
};

export default Loading;
