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
  const { borderRadius, colors } = useDesignState();

  return (
    <div
      className={`
    ${
      outline
        ? "border border-[var(--card-border)] text-[var(--card-text)] shadow-xl"
        : "bg-[var(--card-bg)] text-[var(--card-text)]"
    } 
    h-auto min-w-72 max-w-72 shadow-xl ${className}
  `}
      style={
        {
          "--card-bg": colors.primary,
          "--card-text": outline ? "#000000" : "#ffffff",
          "--card-border": "#000000",
          borderRadius: borderRadius.custom,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
};

export default Card;
