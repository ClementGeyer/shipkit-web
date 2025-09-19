export const files: Record<string, string> = {
  "src/app/layout.tsx": `import "../styles/globals.css";

export const metadata = {
  title: "Generated Landing Page",
  description: "Automatically generated landing page",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "sans-serif" }}>{children}</body>
    </html>
  );
}
`,

  "src/app/page.tsx": `"use client";

import React from "react";
import Button from "../components/Button";
import Section from "../components/Section";
import Image from "next/image";
import { CaseSensitiveIcon, RocketIcon, Settings2Icon, BrushIcon } from "lucide-react";

const FeatureItem = ({ item, orientation, className, icon }: any) => {
  const isHorizontal = orientation === "horizontal";
  return (
    <div
      className={\`overflow-hidden border border-gray-200 shadow-lg flex h-72 \${isHorizontal ? "flex-row p-6" : "flex-col px-6 pt-6"} \${className}\`}
    >
      <div className="flex flex-col justify-center flex-1">
        <div className={\`flex \${isHorizontal ? "flex-row" : "flex-col"} items-center gap-2 mb-1\`}>
          <span className="w-10 h-10 border rounded-md flex justify-center items-center bg-blue-600 text-white">{icon}</span>
          <h3 className="font-semibold text-lg">{item.name}</h3>
        </div>
        <p className={\`\${!isHorizontal ? "text-center" : ""} text-gray-600\`}>
          {item.text}
        </p>
      </div>
    </div>
  );
};

export default function LandingPage() {
  return (
    <>
      <Section>
        <h1 className="text-center font-bold mb-8 text-4xl text-black">
          Build Limitless Web Experiences Without Touching a Line of Code.
        </h1>
        <div className="w-full flex flex-col justify-between items-center">
          <p className="text-center text-lg text-gray-700 mb-6">
            Empowering over <b>50,000+</b> creators worldwide — from solo founders to enterprise teams. Join them today.
          </p>
          <div className="flex gap-4">
            <Button label="Try it for free" outline />
            <Button label="Live playground" />
          </div>
        </div>
      </Section>

      <Section className="text-black flex flex-col items-center">
        <h1 className="text-center font-bold mb-8 text-3xl">What's going on?</h1>
        <div className="flex flex-col w-full max-w-6xl gap-4">
          <div className="flex gap-4">
            <FeatureItem
              item={{ name: "Element Customization", text: "Fine-tune every detail...", media: { url: "https://picsum.photos/800/400", alt: "Editor" } }}
              orientation="horizontal"
              className="flex-[2]"
              icon={<Settings2Icon className="w-6 h-6" />}
            />
            <FeatureItem
              item={{ name: "Easy to Start", text: "Launch your site in minutes...", media: { url: "https://picsum.photos/800/400", alt: "Launch" } }}
              orientation="vertical"
              className="flex-[1]"
              icon={<RocketIcon className="w-6 h-6" />}
            />
          </div>
          <div className="flex gap-4">
            <FeatureItem
              item={{ name: "Content Integration", text: "Easily customize your content...", media: { url: "https://picsum.photos/800/400", alt: "Content" } }}
              orientation="vertical"
              className="flex-[1]"
              icon={<CaseSensitiveIcon className="w-6 h-6" />}
            />
            <FeatureItem
              item={{ name: "Design Theme Control", text: "Effortlessly switch themes...", media: { url: "https://picsum.photos/800/400", alt: "Design" } }}
              orientation="horizontal"
              className="flex-[2]"
              icon={<BrushIcon className="w-6 h-6" />}
            />
          </div>
        </div>
      </Section>
    </>
  );
}
`,

  "src/components/Button.tsx": `import { ReactNode, MouseEventHandler } from "react";
import Link from "next/link";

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
  const baseClass = \`btn shadow-xl px-4 py-2 rounded-md font-semibold \${className} relative overflow-hidden\`;
  const inlineStyles: React.CSSProperties = {
    backgroundColor: outline ? "transparent" : "#2563eb",
    color: outline ? "#2563eb" : "white",
    border: outline ? "2px solid #2563eb" : "none",
  };

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={baseClass} style={inlineStyles}>
          {label}
        </a>
      );
    }
    return (
      <Link href={href} className={baseClass} style={inlineStyles}>
        {label}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={baseClass} style={inlineStyles}>
      {label}
    </button>
  );
};

export default Button;
`,

  "src/components/Section.tsx": `import { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  className?: string;
}

const Section: React.FC<SectionProps> = ({ children, className = "" }) => {
  return (
    <section className={className} style={{ padding: "4rem 2rem" }}>
      {children}
    </section>
  );
};

export default Section;
`,

  "package.json": `{
  "name": "generated-landing-page",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "^14.2.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "lucide-react": "^0.468.0"
  },
  "devDependencies": {
    "typescript": "^5.2.2",
    "tailwindcss": "^3.4.1",
    "@types/react": "^18.2.7",
    "@types/node": "^20.5.1"
  }
}
`,

  "src/styles/globals.css": `@tailwind base;
@tailwind components;
@tailwind utilities;
`,

  "tsconfig.json": `{
  "compilerOptions": {
    "target": "ESNext",
    "lib": ["DOM", "DOM.Iterable", "ESNext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "noEmit": true,
    "incremental": true,
    "esModuleInterop": true,
    "module": "ESNext",
    "moduleResolution": "Node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve"
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx"],
  "exclude": ["node_modules"]
}
`,

  "tailwind.config.ts": `import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
};
export default config;
`,

  "postcss.config.mjs": `/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    tailwindcss: {},
  },
};

export default config;
`,
};