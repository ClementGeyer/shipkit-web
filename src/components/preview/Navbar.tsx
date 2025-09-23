"use client";
import React from "react";
import Button from "@/components/preview/Button";
import { siteConfig } from "@/config/site";
import Media from "@/components/preview/Media";
import { useDesignState } from "@/context/DesignStateContext";

const Navbar: React.FC = () => {
  const { spacing, primaryColor, bodyFontSize } = useDesignState();

  return (
    <header className="px-5 py-7 text-center flex flex-row justify-between items-center shadow-xl">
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
          style={
            {
              fontSize: bodyFontSize,
              "--tw-bg-opacity": "1",
              "--primary": primaryColor,
              "--dynamic-color": primaryColor,
            } as React.CSSProperties
          }
          className="relative flex items-center before:absolute before:inset-x-0 before:bottom-0 before:h-[2px] before:bg-[var(--primary)] before:w-0 before:transition-all before:duration-300 hover:before:w-full hover:text-[var(--dynamic-color)]"
        >
          Documentation
        </a>
        <Button label="Get Started" />
      </div>
    </header>
  );
};

export default Navbar;
