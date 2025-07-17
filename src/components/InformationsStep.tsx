import React, { useState } from "react";
import TextInput from "@/components/TextInput";
import Button from "@/components/Button";

interface InformationsStepProps {
  step: number;
  setStep: (value: number) => void;
}

const InformationsStep: React.FC<InformationsStepProps> = ({
  step,
  setStep,
}) => {
  const [projectName, setProjectName] = useState("");
  const [projectDescription, setProjectDescription] = useState("");

  const [showError, setShowError] = useState({
    projectName: false,
    projectDescription: false,
  });

  const handleNextStep = () => {
    const errors = {
      projectName: projectName.trim() === "",
      projectDescription: projectDescription.trim() === "",
    };

    setShowError(errors);

    const hasError = Object.values(errors).some((val) => val);
    if (!hasError) {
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
          value={projectName}
          onChange={(value) => {
            setProjectName(value);
            setShowError((prev) => ({ ...prev, projectName: false }));
          }}
          showError={showError.projectName}
        />
        <TextInput
          name="Description"
          value={projectDescription}
          onChange={(value) => {
            setProjectDescription(value);
            setShowError((prev) => ({ ...prev, projectDescription: false }));
          }}
          showError={showError.projectDescription}
        />
      </div>
      <div className="flex justify-end mt-auto">
        <Button name="Next step" onClick={handleNextStep} />
      </div>
    </div>
  );
};

export default InformationsStep;
