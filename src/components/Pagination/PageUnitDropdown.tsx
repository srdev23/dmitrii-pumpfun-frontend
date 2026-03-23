import { Listbox, Transition } from "@headlessui/react";
import { Fragment } from "react";
import { DropupIcon } from "../../assets";

interface PageUnitDropdownProps {
  options: number[];
  selected: number;
  onSelect: (option: number) => void;
  setCurrentPage: (page: number) => void;
  label?: string;
}

export const PageUnitDropdown: React.FC<PageUnitDropdownProps> = ({
  options,
  selected,
  onSelect,
  setCurrentPage,
}) => {
  return (
    <Listbox
      value={selected}
      onChange={(value) => {
        onSelect(value);
        setCurrentPage(1);
      }}
    >
      <div className="relative sm:w-[100px]">
        <Listbox.Button className="w-full bg-secondary_dark_500 border border-secondary_dark_600 rounded-md p-2 text-left text-xs flex items-center justify-between focus:outline-none focus:ring-0 hover:cursor-pointer hover:bg-primary_dark_700 transition duration-300 ease-in-out">
          <span className="sm:hidden mr-1">{selected}</span>
          <span className="hidden sm:block">Show {selected}</span>
          <DropupIcon />
        </Listbox.Button>

        <Transition
          as={Fragment}
          enter="transition ease-out duration-100"
          enterFrom="transform opacity-0 scale-95"
          enterTo="transform opacity-100 scale-100"
          leave="transition ease-in duration-75"
          leaveFrom="transform opacity-100 scale-100"
          leaveTo="transform opacity-0 scale-95"
        >
          <Listbox.Options className="absolute z-20 w-full mt-1 bg-secondary_dark_500 border border-secondary_dark_600 rounded-md shadow-lg -translate-y-[166px]">
            {options && options.map((option) => (
              <Listbox.Option
                key={option}
                value={option}
                className={({ active }) =>
                  `px-4 py-2 cursor-pointer ${
                    active ? "bg-bg_gray" : ""
                  } rounded-md`
                }
              >
                {option}
              </Listbox.Option>
            ))}
          </Listbox.Options>
        </Transition>
      </div>
    </Listbox>
  );
};
