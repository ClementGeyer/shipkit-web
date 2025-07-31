"use client";
import React from "react";
import Button from "@/components/preview/Button";
import { siteConfig } from "@/config/site";
import Media from "@/components/preview/Media";
import { useDesignState } from "@/context/DesignStateContext";

const Navbar: React.FC = () => {
  const { spacing } = useDesignState();

  return (
    <header className="px-5 py-7 text-center flex flex-row justify-between items-center">
      <a href={siteConfig.url} className="w-32 h-10 flex">
        <Media
          type="image"
          alt="logo"
          url="/logo.png"
          aspect="logo"
          className="w-full h-auto"
        />
      </a>
      <div className="grid grid-flow-col" style={{ gap: spacing.element }}>
        <a
          href="#"
          className="text-body relative flex items-center text-primary before:absolute before:inset-x-0 before:bottom-0 before:h-[2px] before:bg-primary before:w-0 before:transition-all before:duration-300 hover:before:w-full"
        >
          Documentation
        </a>
        <Button label="Get Started" />
      </div>
    </header>
  );
};

export default Navbar;
