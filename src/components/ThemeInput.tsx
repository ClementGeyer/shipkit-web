"use client";
import React, { useState } from "react";

interface ThemeInputProps {
  colors: {
    primary: string;
    secondary: string;
    default: string;
    background: string;
  };
}

const ThemeInput: React.FC<ThemeInputProps> = ({ colors }) => {
  const [clicked, setClicked] = useState(false);

  return (
    <button
      className={`w-52 bg-transparent outline-none border border-black rounded-xl p-2 shadow-xl flex flex-row justify-around items-center ${
        clicked ? "bg-primary" : "bg-transparent"
      }`}
      onClick={() => setClicked(!clicked)}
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
