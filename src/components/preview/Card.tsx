import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  size?: "sm" | "lg";
}

const Card: React.FC<CardProps> = ({
  children,
  className = "",
  size = "lg",
}) => {
  const heightClasses = {
    sm: "h-auto lg:w-48 md:w-36 w-28",
    lg: "h-auto lg:min-w-72 lg:max-w-72 md:min-w-52 md:max-w-52 min-w-36 max-w-36",
  };

  return (
    <div
      className={`bg-primary rounded-md md:rounded-lg ${heightClasses[size]} ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
