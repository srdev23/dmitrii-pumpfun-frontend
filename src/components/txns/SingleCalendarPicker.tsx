import React, { useState } from "react";
import { format } from "date-fns";
import { DayPicker, DateRange } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { CalendarIcon } from "../../assets";
import { Menu, Transition } from "@headlessui/react";
import { Fragment } from "react";
import { SingleCalendarPickerProps } from "../../types";

export const SingleCalendarPicker: React.FC<SingleCalendarPickerProps> = ({
  startDate,
  endDate,
  setStartDate,
  setEndDate,
}) => {
  const [selectedRange, setSelectedRange] = useState<DateRange | undefined>({
    from: startDate,
    to: endDate,
  });

  const handleRangeSelect = (range: DateRange | undefined) => {
    setSelectedRange(range);
    if (range?.from) {
      setStartDate(range.from);
    }
    if (range?.to) {
      setEndDate(range.to);
    }
  };

  const formatDateRange = () => {
    if (startDate && endDate) {
      return `${format(startDate, "d MMM yyyy")} - ${format(
        endDate,
        "d MMM yyyy"
      )}`;
    }
    if (startDate) {
      return format(startDate, "d MMM yyyy");
    }
    return "Select date range";
  };

  return (
    <Menu as="div" className="relative">
      <Menu.Button className="w-full px-3 h-[36px] flex items-center gap-3 text-left bg-bg_gray_light shadow-[inset_0_1px_1px_1px_#F6F7FA22] rounded-md focus:outline-none hover:cursor-pointer hover:bg-primary_dark_700 transition duration-300 ease-in-out">
        <CalendarIcon />
        <span className="flex items-center text-xxs lg:text-xs xl:text-sm line-clamp-1">
          {formatDateRange()}
        </span>
      </Menu.Button>

      <Transition
        as={Fragment}
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 scale-95"
        enterTo="transform opacity-100 scale-100"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 scale-100"
        leaveTo="transform opacity-0 scale-95"
      >
        <Menu.Items className="absolute mt-[2px] bg-secondary_dark_500 border border-secondary_dark_600 rounded-md p-2 shadow-lg z-[100] text-sm">
          <DayPicker
            mode="range"
            defaultMonth={startDate}
            selected={selectedRange}
            onSelect={handleRangeSelect}
            numberOfMonths={1}
            modifiers={{
              selected: selectedRange,
            }}
            fromDate={new Date(Date.UTC(2000, 0, 1))} // Sets UTC start date
            toDate={new Date(Date.UTC(2100, 11, 31))} // Sets UTC end date
            formatters={{
              formatDay: (date) => {
                return new Date(
                  Date.UTC(
                    date.getUTCFullYear(),
                    date.getUTCMonth(),
                    date.getUTCDate()
                  )
                )
                  .getUTCDate()
                  .toString();
              },
            }}
            modifiersStyles={{
              selected: {
                backgroundColor: "#44444A",
                color: "#E7E0EC",
                borderRadius: "50%",
              },
            }}
            styles={{
              day: { color: "#DCE4E8" },
              caption: { color: "#E7E0EC" },
              head_cell: { color: "#DCE4E8" },
              nav_button: { color: "#DCE4E8" },
            }}
          />
        </Menu.Items>
      </Transition>
    </Menu>
  );
};
