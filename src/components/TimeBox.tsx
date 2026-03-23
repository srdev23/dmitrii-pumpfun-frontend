import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import api from "../utils/api";
import { setIsSniping } from "../store/reducers/botSlice";

export const TimeBox = () => {
  const [time, setTime] = useState(new Date());
  const dispatch = useDispatch();
  const isSniping = useSelector((state: RootState) => state.bot.isSniping);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000); // Updates every second

    const getIsSniping = async () => {
      const { isSniping } = (await api.get("setting/main")).data;
      // console.log("isSniping", isSniping);
      dispatch(setIsSniping(isSniping));
    };
    getIsSniping();
    return () => clearInterval(timer);
  }, []);

  const currentTime = time.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit", // Added seconds
    hour12: false,
    timeZone: "UTC",
  });

  const currentDate = time
    .toLocaleDateString("en-GB", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      timeZone: "UTC",
    })
    .replace(/\//g, "/");

  return (
    <>
      <div className="flex flex-col items-center justify-center w-[100px] hover:cursor-pointer hover:text-white">
        <p className={`text-lg ${isSniping && "text-green-600"}`}>
          {currentTime}
        </p>
        <p className={`text-xs ${isSniping && "text-green-600"}`}>
          {currentDate}
        </p>
      </div>
    </>
  );
};
