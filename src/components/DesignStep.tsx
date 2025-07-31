import React, { useState } from "react";
import ThemeInput from "@/components/ThemeInput";
import SelectInput from "@/components/SelectInput";
import Button from "@/components/Button";
import { useDesignState } from "@/context/DesignStateContext";

interface DesignStepProps {
  step: number;
  setStep: (value: number) => void;
}

const optionsColors = [
  {
    primary: "#01ACB5",
    background: "#FFFFFF",
    text: "#000000",
  },
  {
    primary: "#FFB8D1",
    background: "#FFFFFF",
    text: "#000000",
  },
  {
    primary: "#FFB8B1",
    background: "#FFFFFF",
    text: "#000000",
  },
  {
    primary: "#B1D1FF",
    background: "#FFFFFF",
    text: "#000000",
  },
  {
    primary: "#B8FFB1",
    background: "#FFFFFF",
    text: "#000000",
  },
];

const optionsBody = ["12px", "14px", "16px", "18px"];
const optionsHeading = ["32px", "34px", "36px", "38px"];
const optionsRadius = [
  ".25rem",
  ".5rem",
  ".75rem",
  "1rem",
  "1.25rem",
  "1.5rem",
  "1.75rem",
];
const optionsSpacing = [".5rem", "1rem", "1.5rem", "2rem", "2.5rem", "3rem"];
const optionsFont = [
  "Monospace",
  "Inter",
  "Josefin Sans",
  "Roboto",
  "Open Sans",
  "Rubik",
  "DM Sans",
  "Poppins",
  "Lato",
  "Nunito",
  "Ubuntu",
  "Ranade",
  "Source Sans Pro",
  "Work Sans",
  "Manrope",
  "Object Sans",
  "Raleway",
  "Montserrat",
  "Playfair Display",
  "Libre Baskerville",
  "Soria",
  "Neuton",
  "Lora",
  "Sreda",
  "Arvo",
];

const DesignStep: React.FC<DesignStepProps> = ({ step, setStep }) => {
  const {
    bodyFontSize,
    headingFontSize,
    borderRadius,
    fontFamily,
    spacing,
    setDesignState,
  } = useDesignState();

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
        <div className="flex flex-row flex-wrap gap-4">
          {optionsColors.map((colors, idx) => (
            <ThemeInput
              key={idx}
              colors={colors}
              keyValue="colors"
              selected={selectedThemeIndex === idx}
              onSelected={() => setSelectedThemeIndex(idx)}
              setDesignState={setDesignState}
            />
          ))}
        </div>
        <SelectInput
          name="Font family"
          keyValue="fontFamily"
          options={optionsFont}
          designState={fontFamily}
          setDesignState={setDesignState}
        />
        <div className="flex flex-row gap-4">
          <SelectInput
            name="Heading size"
            keyValue="headingFontSize"
            options={optionsHeading}
            designState={headingFontSize}
            setDesignState={setDesignState}
          />
          <SelectInput
            name="Text size"
            keyValue="bodyFontSize"
            options={optionsBody}
            designState={bodyFontSize}
            setDesignState={setDesignState}
          />
        </div>
        <SelectInput
          name="Border radius"
          keyValue="borderRadius.custom"
          options={optionsRadius}
          designState={borderRadius.custom}
          setDesignState={setDesignState}
        />
        <div className="flex flex-row gap-4">
          <SelectInput
            name="Spacing Section"
            keyValue="spacing.section"
            options={optionsSpacing}
            designState={spacing.section}
            setDesignState={setDesignState}
          />
          <SelectInput
            name="Spacing Element"
            keyValue="spacing.element"
            options={optionsSpacing}
            designState={spacing.element}
            setDesignState={setDesignState}
          />
          <SelectInput
            name="Spacing Title"
            keyValue="spacing.title"
            options={optionsSpacing}
            designState={spacing.title}
            setDesignState={setDesignState}
          />
        </div>
      </div>
      <div className="flex justify-between mt-auto">
        <Button name="Back" onClick={() => setStep(step - 1)} />
        <Button name="Next step" onClick={handleNextStep} />
      </div>
    </div>
  );
};

export default DesignStep;
