"use client";
import React from "react";
import ButtonLink from "@/components/preview/ButtonLink";
import { siteConfig } from "@/config/site";
import Media from "@/components/preview/Media";

const Navbar: React.FC = () => {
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
      <div className="grid grid-flow-col gap-2">
        <a
          href="#"
          className="text-body relative flex items-center text-primary before:absolute before:inset-x-0 before:bottom-0 before:h-[2px] before:bg-primary before:w-0 before:transition-all before:duration-300 hover:before:w-full"
        >
          Documentation
        </a>
        <ButtonLink
          label="Get Started"
          href="#"
          style="primary"
        />
      </div>
    </header>
  );
};

export default Navbar;
