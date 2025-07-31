import { ReactNode } from "react";
import { useDesignState } from "@/context/DesignStateContext";

interface SectionProps {
  children: ReactNode;
  className?: string;
}

const Section: React.FC<SectionProps> = ({ children, className = "" }) => {
  const { spacing } = useDesignState();

  return (
    <section className={className} style={{ padding: spacing.section }}>
      {children}
    </section>
  );
};

export default Section;
