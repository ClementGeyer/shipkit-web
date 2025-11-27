"use client";

import { useEffect, useState, useRef } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import Image from "next/image";

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [hasHadFirstHover, setHasHadFirstHover] = useState(false);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    setScrolled(window.scrollY > 50);

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { href: "#features", label: "Features" },
    { href: "#pricing", label: "Pricing" },
    { href: "#faqs", label: "FAQs" },
    { href: "#why", label: "Why" }
  ];

  const getBubblePosition = (index: number) => {
    const element = itemRefs.current[index];
    if (!element) return { left: 0, width: 0 };
    
    const rect = element.getBoundingClientRect();
    const container = element.parentElement;
    if (!container) return { left: 0, width: 0 };
    
    const containerRect = container.getBoundingClientRect();
    
    return {
      left: rect.left - containerRect.left,
      width: rect.width
    };
  };

  const handleMouseEnter = (index: number) => {
    if (!hasHadFirstHover) {
      setHasHadFirstHover(true);
      setHoveredIndex(index);
      return;
    }
    setHoveredIndex(index);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
  };

  const bubbleStyle = hoveredIndex !== null 
    ? getBubblePosition(hoveredIndex)
    : { left: 0, width: 0, opacity: 0 };

  return (
    <div className="fixed top-4 z-50 w-full px-4">
      <div
        className={cn(
          "backdrop-blur-md text-white border border-white/20 transition-all duration-1000 ease-in-out mx-auto",
          "overflow-hidden",
          scrolled
            ? "h-12 rounded-3xl w-[480px]"
            : "h-16 w-full rounded-3xl max-w-7xl border-transparent"
        )}
      >
        <nav className="h-full flex items-center justify-between px-2">
          <div className="flex-shrink-0">
            <div
              className={cn(
                "font-bold transition-all duration-700 ease-in-out",
                scrolled ? "text-sm" : "text-lg"
              )}
            >
              <Image src="/construction-tools.png" alt="Logo" width={30} height={30} />
            </div>
          </div>

          <div
            className={cn(
              "flex items-center transition-all duration-700 ease-in-out relative",
              scrolled ? "gap-0" : "gap-12"
            )}
          >
            <div
              className={cn(
                "absolute bg-white/30 rounded-3xl h-8 backdrop-blur-sm",
                hasHadFirstHover ? "transition-all duration-300 ease-out" : "transition-none"
              )}
              style={{
                left: `${bubbleStyle.left}px`,
                width: `${bubbleStyle.width}px`,
                opacity: hoveredIndex !== null ? 1 : 0,
              }}
            />
            
            {navItems.map((item, index) => (
              <a
                key={item.href}
                ref={el => { itemRefs.current[index] = el }}
                href={item.href}
                className="text-sm transition-colors whitespace-nowrap relative z-10 py-2 px-4"
                onMouseEnter={() => handleMouseEnter(index)}
                onMouseLeave={handleMouseLeave}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex-shrink-0">
            <Button
              size="sm"
              className="text-sm h-9 px-4 whitespace-nowrap transition-all duration-700 ease-in-out rounded-3xl"
            >
              Get started
            </Button>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;