"use client";

import React from "react";
import Button from "@/components/preview/Button";
import Section from "../preview/Section";
// import Media from "@/components/Media";

interface HeroProps {
  highlight?: boolean;
}

const Hero2: React.FC<HeroProps> = () => {
  return (
    <Section className="flex flex-col gap-element">
      <div className="flex flex-[5] text-center flex-col items-center">
        <h1 className="text-heading flex flex-col items-center font-bold text-black relative leading-tight mb-title">
          Title
        </h1>
        <p className="text-body text-black mb-1">Description</p>
        <div className="grid grid-flow-col gap-element">
          <Button
            label="Secondary Button"
            href="#"
            outline
          />
          <Button
            label="Primary Button"
            href="#"
          />
        </div>
      </div>
      {/* <div className="mx-80 mt-8">
        <Media
          type={hero.media.type}
          alt={hero.media.alt}
          url={hero.media.url}
          className="rounded-md"
        />
      </div> */}
    </Section>
  );
};

export default Hero2;
