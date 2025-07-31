"use client";
import React, { useState } from "react";
import Breadcrumb from "@/components/Breadcrumb";
import InformationsStep from "@/components/InformationsStep";
import DesignStep from "@/components/DesignStep";
import WebsitePreview from "@/components/WebsitePreview";

const Maker: React.FC = () => {
  const [step, setStep] = useState(0);

  return (
    <div className="flex flex-row justify-between">
      <div className="w-full">
        <div className="m-12">
          <Breadcrumb step={step} />
        </div>
        <div className="flex flex-row">
          <div className="my-10 mx-20 flex flex-col gap-10 w-full">
            {step === 0 && <InformationsStep step={step} setStep={setStep} />}
            {step === 1 && <DesignStep step={step} setStep={setStep} />}
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center h-[100vh] pr-16">
        <WebsitePreview />
      </div>
    </div>
  );
};

export default Maker;
