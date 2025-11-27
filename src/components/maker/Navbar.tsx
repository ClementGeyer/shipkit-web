"use client";
import React from "react";
import ThemeToggle from "@/components/maker/ThemeToggle";

const Navbar: React.FC = () => {
  return (
    <header className="px-5 py-2 text-center flex flex-row justify-end items-center shadow-xl">
      <ThemeToggle />
    </header>
  );
};

export default Navbar;
