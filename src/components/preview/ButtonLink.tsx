import Link from "next/link";
import { ReactNode, MouseEventHandler } from "react";

export type ButtonStyle = "primary" | "outline";
export type ButtonSize = "sm" | "lg";

export interface ButtonLinkProps {
  label: ReactNode | string;
  href?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  style: ButtonStyle;
  size?: ButtonSize;
  invert?: boolean;
  className?: string;
}


export interface NavButton {
  name: string;
  link: string;
}


const ButtonLink: React.FC<ButtonLinkProps> = ({
  label,
  href,
  onClick,
  style,
  size = "lg",
  invert = false,
  className = "",
}) => {
  const getButtonStyle = (): string => {
    const sizeClasses: Record<ButtonSize, string> = {
      lg: "xl:min-w-60 xl:max-w-60 lg:min-w-48 lg:max-w-48 md:min-w-32 md:max-w-32 min-w-22 max-w-22 xl:min-h-14 xl:max-h-14 lg:min-h-12 lg:max-h-12 md:min-h-10 md:max-h-10 min-h-7 max-h-7 lg:rounded-md rounded-sm lg:text-body md:text-small text-extraSmall",
      sm: "lg:min-w-28 lg:max-w-28 min-w-22 max-w-22 lg:min-h-10 lg:max-h-10 min-h-7 max-h-7 rounded-sm md:text-small text-extraSmall",
    };

    const styleClasses: Record<ButtonStyle, string> = {
      primary: invert
        ? "bg-default text-primary hover:bg-default/90"
        : "bg-primary text-white hover:bg-primary/90",
      outline: invert
        ? "bg-transparent text-white hover:bg-white hover:text-primary"
        : "border-primary text-primary bg-transparent hover:border-primary hover:bg-primary/90 hover:text-white",
    };

    return `btn ${sizeClasses[size]} ${styleClasses[style]} ${className}`;
  };

  if (href) {
    return (
      <Link href={href} className={getButtonStyle()}>
        {label}
      </Link>
    );
  }

  return (
    <button type = "button" onClick={onClick} className={getButtonStyle()}>
      {label}
    </button>
  );
};

export default ButtonLink;
