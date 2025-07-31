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
  const { borderRadius } = useDesignState();
  const baseClass = `btn shadow-xl ${className}`;
  const variantClass = outline
    ? "bg-transparent hover:bg-white hover:text-primary"
    : "bg-primary text-white hover:bg-primary/90";

  const combinedClass = `${baseClass} ${variantClass}`;

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={combinedClass} style={{ borderRadius: borderRadius.custom }}>
          {label}
        </a>
      );
    }

    return (
      <Link href={href} className={combinedClass} style={{ borderRadius: borderRadius.custom }}>
        {label}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={combinedClass} style={{ borderRadius: borderRadius.custom }}>
      {label}
    </button>
  );
};

export default Button;
