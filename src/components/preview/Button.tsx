import { ReactNode, MouseEventHandler } from "react";
import Link from "next/link";
import { useDesignState } from "@/context/DesignStateContext";

export interface ButtonProps {
  label: ReactNode | string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  outline?: boolean;
  className?: string;
  href?: string;
  external?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  outline = false,
  className = "",
  href,
  external = false,
}) => {
  const { borderRadius, primaryColor } = useDesignState();

  const baseClass = `btn shadow-xl ${className} relative overflow-hidden`;

  const inlineStyles: React.CSSProperties = {
    borderRadius: borderRadius.custom,
    backgroundColor: outline ? "transparent" : primaryColor,
    color: outline ? primaryColor : "white",
  };

  const variantHoverClass = outline
    ? "hover:bg-white hover:text-primary dark:border-white"
    : "hover:bg-primary/90";

  const combinedClass = `${baseClass} ${variantHoverClass}`;

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClass}
          style={inlineStyles}
        >
          {label}
        </a>
      );
    }

    return (
      <Link href={href} className={combinedClass} style={inlineStyles}>
        {label}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={combinedClass}
      style={inlineStyles}
    >
      {label}
    </button>
  );
};

export default Button;
