"use client";
import React, { useState } from "react";
import Breadcrumb from "@/components/Breadcrumb";
import InformationsStep from "@/components/InformationsStep";
import DesignStep from "@/components/DesignStep";
import WebsitePreview from "@/components/WebsitePreview";
import Button from "@/components/Button";

const Maker: React.FC = () => {
  const [step, setStep] = useState(0);
  return (
    <div>
      <div className="m-10">
        <Breadcrumb step={step} />
      </div>
      <div className="flex flex-row">
        <div className="w-[50vw] m-20 flex flex-col gap-10">
          {step === 0 && <InformationsStep />}
          {step === 1 && <DesignStep />}
          <div className="flex justify-end mt-auto">
            <Button name="Next step" onClick={() => setStep(step + 1)} />
          </div>
        </div>
        <div className="w-[50vw] mx-20">
          <WebsitePreview />
        </div>
      </div>
    </div>
  );
};

export default Maker;
