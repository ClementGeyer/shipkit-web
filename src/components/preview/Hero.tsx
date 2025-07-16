"use client";

import React from "react";
import ButtonLink from "@/components/preview/ButtonLink";
import Media from "@/components/preview/Media";

const Hero: React.FC = () => {
  return (
    <div>
      <h1 className="mb-1 text-xl text-center text-black">
        A hero hook for your project
      </h1>

      <div className="w-full flex flex-col justify-between items-center gap-4">
        <div className="mb-1 flex flex-[5] flex-col items-center justify-center w-full">
          <p className="text-center text-small text-black mb-1">
            Cool description of your projects goals
          </p>
          <div className="flex gap-2 mt-1">
            <ButtonLink size="sm" label="Try it out" href="#" style="outline" />
            <ButtonLink
              size="sm"
              label="See pricings"
              href="#"
              style="primary"
            />
          </div>
        </div>

        <div className="px-32 w-full">
          <Media
            type="image"
            alt="placeholder_hero"
            url="https://picsum.photos/800/400"
            className="rounded-md w-full h-auto"
          />
        </div>
      </div>
    </div>
  );
};

export default Hero;
