"use client";
import { useEffect } from "react";

interface FontLoaderProps {
  font: string;
  children: React.ReactNode;
}

const FontLoader = ({ font, children }: FontLoaderProps) => {
  useEffect(() => {
    if (!font) return;

    const fontParam = font.replace(/ /g, "+");
    const href = `https://fonts.googleapis.com/css2?family=${fontParam}:wght@400;500;700&display=swap`;

    const link = document.createElement("link");
    link.href = href;
    link.rel = "stylesheet";
    document.head.appendChild(link);

    return () => {
      document.head.removeChild(link);
    };
  }, [font]);

  return (
    <div style={{ fontFamily: `${font}` }} className="h-full w-full">
      {children}
    </div>
  );
};

export default FontLoader;
