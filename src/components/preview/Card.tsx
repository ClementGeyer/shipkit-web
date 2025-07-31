import { ReactNode } from "react";
import { useDesignState } from "@/context/DesignStateContext";

interface CardProps {
  children: ReactNode;
  className?: string;
  outline?: boolean;
}

const Card: React.FC<CardProps> = ({
  children,
  className = "",
  outline = false,
}) => {
  const { borderRadius } = useDesignState();

  return (
    <div
      className={`${outline ? 'border border-black shadow-xl text-black' : 'bg-primary text-white'} h-auto min-w-72 max-w-72 ${className}`}
      style={{ borderRadius: borderRadius.custom }}
    >
      {children}
    </div>
  );
};

export default Card;
