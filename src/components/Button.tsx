import React, { MouseEventHandler } from "react";

interface ButtonProps {
    name: string;
    onClick?: MouseEventHandler<HTMLButtonElement>;
}

const Button: React.FC<ButtonProps> = ({name, onClick}) => {
  return (
    <button className="w-36 h-12 bg-transparent border border-black rounded-md shadow-xl hover:bg-primary hover:text-white dark:border-white" onClick={onClick}>
        {name}
    </button>
  );
};

export default Button;
