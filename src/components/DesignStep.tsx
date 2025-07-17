import React, { useEffect, useState } from "react";
import ThemeInput from "@/components/ThemeInput";
import SelectInput from "@/components/SelectInput";
import Button from "@/components/Button";

interface DesignStepProps {
  step: number;
  setStep: (value: number) => void;
}

const colors = {
  primary: "#BCE8BA",
  secondary: "#80BE7C",
  default: "#BD8B53",
  background: "#FFFFFF",
};

const options = [
  { name: "2px", value: 2 },
  { name: "4px", value: 4 },
  { name: "6px", value: 6 },
  { name: "8px", value: 8 },
];

const DesignStep: React.FC<DesignStepProps> = ({ step, setStep }) => {
  const [selectedThemeIndex, setSelectedThemeIndex] = useState(0);

  const handleNextStep = () => {
    setStep(step + 1);
  };

  return (
    <div className="flex flex-col h-[70vh] p-4">
      <div className="flex flex-col gap-4">
        <h1>
          <b>Step 2: </b>Design
        </h1>
        <p>Choose a theme</p>
        <div className="grid grid-flow-row grid-cols-3 gap-4">
          {[...Array(5)].map((_, idx) => (
            <ThemeInput
              key={idx}
              colors={colors}
              selected={selectedThemeIndex === idx}
              onClick={() => setSelectedThemeIndex(idx)}
            />
          ))}
        </div>
        <SelectInput name="Font family" options={options} />
        <div className="flex flex-row gap-4">
          <SelectInput name="Heading size" options={options} />
          <SelectInput name="Text size" options={options} />
        </div>
        <SelectInput name="Border radius" options={options} />
        <SelectInput name="Spacing" options={options} />
      </div>
      <div className="flex justify-between mt-auto">
        <Button name="Back" onClick={() => setStep(step - 1)} />
        <Button name="Next step" onClick={handleNextStep} />
      </div>
    </div>
  );
};

export default DesignStep;
