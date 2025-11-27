"use client";
import Section from "@/components/landingpage/Section";
import Image from "next/image";

const Features: React.FC<{ invert?: boolean; title?: string; description?: string }> = ({ invert = false, title, description }) => {
  return (
    <Section
      className={`flex items-center justify-around ${
        invert ? "flex-row-reverse" : "flex-row"
      }`}
    >
      <div className={`max-w-2xl text-left flex flex-col ${invert ? "text-right" : "text-left"}`}>
        <h1 className="text-heading font-bold mb-title">{title}</h1>
        <p className="text-body">
          {description}
        </p>
      </div>

      <Image src="/stockholm.jpg" alt="laptop" width={600} height={600} />
    </Section>
  );
};

export default Features;
