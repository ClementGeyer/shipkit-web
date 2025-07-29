import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  size?: "sm" | "lg";
  outline?: boolean;
}

const Card: React.FC<CardProps> = ({
  children,
  className = "",
  size = "lg",
  outline = false,
}) => {
  const heightClasses = {
    sm: "h-auto lg:w-48 md:w-36 w-28",
    lg: "h-auto min-w-72 max-w-72",
  };

  return (
    <div
      className={`${outline ? 'border border-black shadow-xl text-black' : 'bg-primary text-white'} rounded-md md:rounded-lg ${heightClasses[size]} ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
