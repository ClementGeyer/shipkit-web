import React from "react";

interface TextInputProps {
  name: string;
  value: string;
  onChange: (value: string) => void;
  showError?: boolean;
}

const TextInput: React.FC<TextInputProps> = ({
  name,
  value,
  onChange,
  showError = false,
}) => {
  return (
    <div className="flex flex-col gap-1">
      <label>{name}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`p-2 rounded-md border shadow-xl w-96 bg-white dark:bg-zinc-900 ${
          showError ? "border-red-500" : "border-black dark:border-white"
        }`}
      />
      <span
        className={`text-sm text-error h-4 transition-all duration-200 ${
          showError ? "visible" : "invisible"
        }`}
      >
        This field is required.
      </span>
    </div>
  );
};

export default TextInput;
