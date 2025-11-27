"use client";
import React, { useState } from "react";
import Breadcrumb from "@/components/maker/Breadcrumb";
import InformationsStep from "@/components/maker/InformationsStep";
import DesignStep from "@/components/maker/DesignStep";
import WebsitePreview from "@/components/maker/WebsitePreview";
import DownloadDeployStep from "@/components/maker/DownloadDeployStep";

const Maker: React.FC = () => {
  const [step, setStep] = useState(0);

  return (
    <div className="flex flex-1 flex-row justify-between">
      <div className="flex flex-col w-fit mx-12">
        <div className="my-8">
          <Breadcrumb step={step} />
        </div>
        <div className="flex flex-col flex-1">
          <div className="flex flex-col gap-10">
            {step === 0 && <InformationsStep step={step} setStep={setStep} />}
            {step === 1 && <DesignStep step={step} setStep={setStep} />}
            {step === 2 && <DesignStep step={step} setStep={setStep} />}
            {step === 3 && <DownloadDeployStep />}
          </div>
        </div>
      </div>

      <div className="flex justify-center items-center px-12 bg-grey w-full">
        <WebsitePreview step={step} />
      </div>
    </div>
  );
};

export default Maker;
