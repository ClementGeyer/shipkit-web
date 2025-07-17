import React from "react";

interface ThemeInputProps {
  colors: {
    primary: string;
    secondary: string;
    default: string;
    background: string;
  };
  selected?: boolean;
  onClick?: () => void;
}

const ThemeInput: React.FC<ThemeInputProps> = ({ colors, selected, onClick }) => {
  return (
    <button
      type="button"
      className={`w-52 outline-none border border-black rounded-xl p-2 shadow-xl flex flex-row justify-around items-center ${
        selected ? "bg-primary" : ""
      }`}
      onClick={onClick}
    >
      <div
        style={{ backgroundColor: colors.primary }}
        className="w-7 h-7 rounded-md"
      />
      <div
        style={{ backgroundColor: colors.secondary }}
        className="w-7 h-7 rounded-md"
      />
      <div
        style={{ backgroundColor: colors.default }}
        className="w-7 h-7 rounded-md"
      />
      <div
        style={{ backgroundColor: colors.background }}
        className="w-7 h-7 rounded-md"
      />
    </button>
  );
};

export default ThemeInput;
