"use client";
import {
  Listbox,
  ListboxButton,
  ListboxOptions,
  ListboxOption,
} from "@headlessui/react";
import { DesignState } from "@/context/DesignStateContext";

interface SelectInputProps {
  name: string;
  keyValue: string;
  options: string[];
  designState: string;
  setDesignState: (newState: Partial<DesignState>) => void;
}

const SelectInput: React.FC<SelectInputProps> = ({
  name,
  keyValue,
  options,
  designState,
  setDesignState,
}) => {
  return (
    <div>
      <p className="block mb-1 text-black dark:text-white">{name}</p>
      <div className="relative w-52">
        <Listbox
          value={designState}
          onChange={(val) => setDesignState({ [keyValue]: val })}
        >
          <ListboxButton className="w-full bg-transparent outline-none border border-black rounded-md p-2 pr-10 shadow-xl text-left dark:border-white">
            {designState}
          </ListboxButton>
          <ListboxOptions className="absolute mt-1 w-full bg-base-100 border border-black rounded-md shadow-xl z-10 max-h-48 overflow-y-auto">
            {options.map((option) => (
              <ListboxOption
                key={option}
                value={option}
                className="p-2 cursor-pointer hover:bg-primary hover:text-white first:rounded-t-[0.7rem] last:rounded-b-[0.7rem]"
              >
                {option}
              </ListboxOption>
            ))}
          </ListboxOptions>
        </Listbox>

        <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
          <svg
            className="w-4 h-4 text-black dark:text-white"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default SelectInput;
