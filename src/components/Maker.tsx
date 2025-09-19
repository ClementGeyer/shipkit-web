"use client";
import React, { useState } from "react";
import Breadcrumb from "@/components/Breadcrumb";
import InformationsStep from "@/components/InformationsStep";
import DesignStep from "@/components/DesignStep";
import WebsitePreview from "@/components/WebsitePreview";
import DownloadDeployStep from "@/components/DownloadDeployStep";

const Maker: React.FC = () => {
  const [step, setStep] = useState(3);

  return (
    <div className={`flex ${step === 3 ? "flex-col" : "flex-row"} justify-between`}>
      <div className={`flex w-full ${step === 3 ? "flex-row justify-between" : "flex-col"}`}>
        <div className="m-12">
          <Breadcrumb step={step} />
        </div>
        <div className={`flex flex-row ${step === 3 ? "items-center" : ""}`}>
          <div className="mx-20 flex flex-col gap-10 w-full">
            {step === 0 && <InformationsStep step={step} setStep={setStep} />}
            {step === 1 && <DesignStep step={step} setStep={setStep} />}
            {step === 2 && <DesignStep step={step} setStep={setStep} />}
            {step === 3 && <DownloadDeployStep />}
          </div>
        </div>
      </div>
      <div className={`flex items-center justify-center ${step < 3 ? "pr-16 h-[100vh]" : ""}`}>
        <WebsitePreview step={step} />
      </div>
    </div>
  );
};

export default Maker;
