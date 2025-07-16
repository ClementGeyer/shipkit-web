"use client";
import React from "react";
import ButtonLink from "@/components/preview/ButtonLink";
import { siteConfig } from "@/config/site";
import Media from "@/components/preview/Media";

const Navbar: React.FC = () => {
  return (
    <header className="md:px-spacing_sm p-spacing_xs text-center flex flex-row justify-between items-center">
      <a href={siteConfig.url} className="lg:w-64 lg:h-12 md:w-32 md:h-10 w-20 h-4 flex">
        <Media
          type="image"
          alt="logo"
          url="/logo.png"
          aspect="logo"
          className="w-full h-auto"
        />
      </a>
      <div className="grid grid-flow-col md:gap-gap_lg gap-gap_sm">
        <a
          href="#"
          className="md:text-body text-extraSmall relative flex items-center text-primary before:absolute before:inset-x-0 before:bottom-0 before:h-[2px] before:bg-primary before:w-0 before:transition-all before:duration-300 hover:before:w-full"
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
