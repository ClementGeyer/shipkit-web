import React from "react";
import { DesignState } from "@/context/DesignStateContext";

interface ThemeInputProps {
  colors: {
    primary: string;
    background: string;
    text: string;
  };
  keyValue: string;
  selected?: boolean;
  setDesignState: (newState: Partial<DesignState>) => void;
  onSelected: () => void;
}

const ThemeInput: React.FC<ThemeInputProps> = ({ colors, keyValue, selected, setDesignState, onSelected }) => {
  return (
    <button
      type="button"
      className={`w-40 outline-none border border-black rounded-xl p-2 shadow-xl flex flex-row justify-around items-center ${
        selected ? "bg-primary" : ""
      }`}
      onClick={() => {
        onSelected();
        setDesignState({ [keyValue]: colors })
      }}
    >
      <div
        style={{ backgroundColor: colors.primary }}
        className="w-7 h-7 rounded-md border border-black"
      />
      <div
        style={{ backgroundColor: colors.background }}
        className="w-7 h-7 rounded-md border border-black"
      />
      <div
        style={{ backgroundColor: colors.text }}
        className="w-7 h-7 rounded-md border border-black"
      />
    </button>
  );
};

export default ThemeInput;
