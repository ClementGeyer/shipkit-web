import React from "react";

interface TextInputProps{
    name: string;
}

const TextInput: React.FC<TextInputProps> = ({ name }) => {
  return (
    <div>
      <label
        htmlFor="text-input"
        className="block mb-1 text-black"
      >
        {name}
      </label>
      <input type="text" id="text-input" className="w-96 bg-transparent outline-none border border-black rounded-xl p-3 shadow-xl" />
    </div>
  );
};

export default TextInput;
