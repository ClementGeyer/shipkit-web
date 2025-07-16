"use client";
import {
  Listbox,
  ListboxButton,
  ListboxOptions,
  ListboxOption,
} from "@headlessui/react";
import { useState } from "react";

interface SelectInputProps {
  name: string;
  options: {
    name: string;
    value: number;
  }[];
}

const SelectInput: React.FC<SelectInputProps> = ({ name, options }) => {
  const [selected, setSelected] = useState(options[0]);

  return (
    <div>
      <p className="block mb-1 text-black">{name}</p>
      <div className="relative w-52">
        <Listbox value={selected} onChange={setSelected}>
          <ListboxButton className="w-full bg-transparent outline-none border border-black rounded-xl p-2 pr-10 shadow-xl text-left">
            {selected.name}
          </ListboxButton>
          <ListboxOptions className="absolute mt-1 w-full bg-base-100 border border-black rounded-xl shadow-xl z-10">
            {options.map((option) => (
              <ListboxOption
                key={option.value}
                value={option}
                className="p-2 cursor-pointer bg-neutral-400 hover:bg-primary hover:text-white first:rounded-t-[0.7rem] last:rounded-b-[0.7rem]"
              >
                {option.name}
              </ListboxOption>
            ))}
          </ListboxOptions>
        </Listbox>

        <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
          <svg
            className="w-4 h-4 text-black"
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
