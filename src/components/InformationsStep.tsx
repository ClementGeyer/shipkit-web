import React, { useState } from "react";
import TextInput from "@/components/TextInput";
import Button from "@/components/Button";
import { useDesignState } from "@/context/DesignStateContext";

interface InformationsStepProps {
  step: number;
  setStep: (value: number) => void;
}

const InformationsStep: React.FC<InformationsStepProps> = ({
  step,
  setStep,
}) => {
  const { projectName, projectDescription, setDesignState } = useDesignState();
  const [designProjectName, setProjectName] = useState(projectName);
  const [designProjectDescription, setProjectDescription] = useState(projectDescription);

  const [showError, setShowError] = useState({
    designProjectName: false,
    designProjectDescription: false,
  });

  const handleNextStep = () => {
    const errors = {
      designProjectName: designProjectName.trim() === "",
      designProjectDescription: designProjectDescription.trim() === "",
    };

    setShowError(errors);

    const hasError = Object.values(errors).some((val) => val);
    if (!hasError) {
      setDesignState({ projectName: designProjectName, projectDescription: designProjectDescription });
      setStep(step + 1);
    }
  };

  return (
    <div className="flex flex-col h-[70vh] p-4">
      <div className="flex flex-col gap-4 flex-grow">
        <h1>
          <b>Step 1:</b> Basic Informations
        </h1>
        <TextInput
          name="Project name"
          value={designProjectName}
          onChange={(value) => {
            setProjectName(value);
            setShowError((prev) => ({ ...prev, designProjectName: false }));
          }}
          showError={showError.designProjectName}
        />
        <TextInput
          name="Description"
          value={designProjectDescription}
          onChange={(value) => {
            setProjectDescription(value);
            setShowError((prev) => ({ ...prev, designProjectDescription: false }));
          }}
          showError={showError.designProjectDescription}
        />
      </div>
      <div className="flex justify-end mt-auto">
        <Button name="Next step" onClick={handleNextStep} />
      </div>
    </div>
  );
};

export default InformationsStep;
