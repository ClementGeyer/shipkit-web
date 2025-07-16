import React from "react";
import TextInput from "@/components/TextInput";

const InformationsStep: React.FC = () => {
  return (
    <div className="flex flex-col gap-4">
        <h1><b>Step 1: </b>Basic Informations</h1>
        <TextInput name="Project name" />
        <TextInput name="Description" />
    </div>
  );
}

export default InformationsStep;
