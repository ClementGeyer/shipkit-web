"use client";
import React, { useState } from "react";
import Breadcrumb from "@/components/Breadcrumb";
import InformationsStep from "@/components/InformationsStep";
import DesignStep from "@/components/DesignStep";
import WebsitePreview from "@/components/WebsitePreview";
import DownloadDeployStep from "@/components/DownloadDeployStep";
import ThemeToggle from "@/components/ThemeToggle";

const Maker: React.FC = () => {
  const [step, setStep] = useState(0);

  return (
    <div
      className={`flex flex-1 ${
        step === 3 ? "flex-col" : "flex-row"
      } justify-between`}
    >
      <div
        className={`flex flex-col w-full ${
          step === 3 ? "flex-row justify-between" : ""
        }`}
      >
        <div className="mx-12 my-8">
          <Breadcrumb step={step} />
        </div>
        <div className="flex flex-col flex-1">
          <div className="mx-20 flex flex-col gap-10 overflow-y-scroll">
            {step === 0 && <InformationsStep step={step} setStep={setStep} />}
            {step === 1 && <DesignStep step={step} setStep={setStep} />}
            {step === 2 && <DesignStep step={step} setStep={setStep} />}
            {step === 3 && <DownloadDeployStep />}
          </div>
        </div>
      </div>

      <div className={`flex justify-center items-center flex-1 mx-4`}>
        <WebsitePreview step={step} />
      </div>
    </div>
  );
};

export default Maker;
