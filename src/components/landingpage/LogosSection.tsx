"use client";

import Section from "./Section";
import Image from "next/image";

const techStack = [
  { name: "Next.js", src: "/nextjs-ar21.svg" },
  { name: "Stripe", src: "/stripe-ar21.svg" },
  { name: "Mailgun", src: "/mailgun-ar21.svg" },
  { name: "Supabase", src: "/supabase-ar21.svg" },
  { name: "Tailwind CSS", src: "/tailwindcss-ar21.svg" },
];

const LogosSection: React.FC = () => {
  return (
    <Section className="py-12">
      <div className="max-w-5xl mx-auto text-center">
        <p className="mb-element">Uses</p>
        <div className="flex flex-wrap justify-center items-center gap-section">
          {techStack.map((tech) => (
            <div key={tech.name} className="flex items-center">
              <Image
                src={tech.src}
                alt={tech.name}
                width={120}
                height={40}
                className="object-contain opacity-80 hover:opacity-100 transition-opacity"
              />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export default LogosSection;