"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

interface HeroProps {
  highlight?: boolean;
}

const Hero2: React.FC<HeroProps> = () => {
  return (
    <div className="flex flex-col gap-element items-center justify-around pt-32 p-section">
      <div className="flex text-center flex-col items-center">
        <h1 className="text-heading flex flex-col items-center font-bold relative leading-tight mb-1">
          Skip the setup. Ship the product.
        </h1>
        <p className="text-body mb-title w-[70%]">
          A Next.js SaaS boilerplate that turns your idea into a live app before
          the weekend’s over
        </p>
        <div className="grid grid-flow-col gap-element">
          <Button>Start building (free)</Button>
          <Button variant="outline">View prices</Button>
        </div>
        <p className="text-xs mb-1">No sign-up required — try it instantly.</p>
      </div>
      <Image src="/stockholm.jpg" alt="laptop" width={1000} height={1000} />
    </div>
  );
};

export default Hero2;
