"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, Bookmark } from "lucide-react";

interface HoverState {
  width: number;
  left: number;
  opacity: number;
  shouldSlide: boolean;
}

interface NavItem {
  name: string;
  href: string;
}

const Navbar2: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hoverState, setHoverState] = useState<HoverState>({
    width: 0,
    left: 0,
    opacity: 0,
    shouldSlide: false,
  });

  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastHoveredIndexRef = useRef<number | null>(null);
  const isInNavRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 0);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems: NavItem[] = [
    { name: "Features", href: "/features" },
    { name: "Pricing", href: "/pricing" },
    { name: "FAQs", href: "/faqs" },
    { name: "Why", href: "/why" },
  ];

  const handleLinkHover = (index: number) => {
    if (window.innerWidth < 768) return;

    const link = linkRefs.current[index];
    const container = containerRef.current;

    if (!link || !container) return;

    const linkRect = link.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    const relativeLeft = linkRect.left - containerRect.left;
    const shouldSlide =
      isInNavRef.current && lastHoveredIndexRef.current !== null;

    setHoverState({
      width: linkRect.width,
      left: relativeLeft,
      opacity: 1,
      shouldSlide,
    });

    lastHoveredIndexRef.current = index;
    isInNavRef.current = true;
  };

  const handleContainerEnter = () => {
    if (window.innerWidth < 768) return;
    isInNavRef.current = true;
  };

  const handleContainerLeave = () => {
    if (window.innerWidth < 768) return;
    setHoverState((prev) => ({ ...prev, opacity: 0 }));
    isInNavRef.current = false;
    lastHoveredIndexRef.current = null;
  };

  const handleMobileLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      {/* Desktop Navbar - hidden on mobile */}
      <div
        className={`hidden md:block fixed left-1/2 z-50 -translate-x-1/2 transition-all duration-700 ease-out ${
          isScrolled ? "top-6" : "top-0"
        }`}
      >
        <div
          className={`backdrop-blur-md transition-all duration-700 ease-out ${
            isScrolled
              ? "w-[450px] h-12 rounded-full"
              : "w-screen h-16 rounded-none -mx-8"
          }`}
          style={{
            border: isScrolled ? "1px solid rgb(229, 231, 235)" : "none",
          }}
        >
          <div className={`h-full ${isScrolled ? "px-4" : "px-8"}`}>
            <div className="flex items-center justify-between h-full">
              <div
                className={`flex items-center transition-all duration-700 ease-out ${
                  isScrolled ? "w-6" : "w-auto"
                }`}
              >
                <Link href="/" className="flex items-center space-x-2">
                  <Bookmark className="h-6 w-6 text-purple-600 flex-shrink-0" />
                  {!isScrolled && (
                    <span className="font-bold whitespace-nowrap">ShipKit</span>
                  )}
                </Link>
              </div>

              <div
                ref={containerRef}
                className="relative flex items-center space-x-2"
                onMouseEnter={handleContainerEnter}
                onMouseLeave={handleContainerLeave}
              >
                <div
                  className="absolute h-8 bg-gray-100/20 backdrop-blur-sm rounded-full pointer-events-none"
                  style={{
                    width: `${hoverState.width}px`,
                    left: `${hoverState.left}px`,
                    opacity: hoverState.opacity,
                    top: "50%",
                    transform: "translateY(-50%)",
                    transition: hoverState.shouldSlide
                      ? "all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.3s ease-out"
                      : "opacity 0.3s ease-out",
                  }}
                />

                {navItems.map((item, index) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    ref={(el) => {
                      linkRefs.current[index] = el;
                    }}
                    className="font-medium whitespace-nowrap text-sm relative z-10 px-3 py-2 rounded-md"
                    onMouseEnter={() => handleLinkHover(index)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              <div className="flex items-center">
                <Button
                  asChild
                  className={isScrolled ? "text-sm h-8 px-3" : "h-9 px-4"}
                >
                  <Link href="/maker">Get started</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navbar - visible on mobile */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-gray-200 h-16 px-4">
        <div className="flex items-center justify-between h-full">
          <Link href="/" className="flex items-center space-x-2">
            <Bookmark className="h-6 w-6 text-purple-600" />
            <span className="font-bold whitespace-nowrap">ShipKit</span>
          </Link>

          <div className="flex items-center space-x-4">
            <Button asChild className="h-9 px-4">
              <Link href="/maker">Get started</Link>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden fixed top-16 left-0 right-0 z-50 backdrop-blur-md border-b border-gray-200 py-4">
          <div className="container mx-auto px-4">
            <div className="space-y-3">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block text-base font-medium text-gray-700 hover:bg-gray-50 px-3 py-3 rounded-md transition-colors"
                  onClick={handleMobileLinkClick}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
      <div className="md:hidden h-16" />
      <div className={`hidden md:block ${isScrolled ? "h-20" : "h-16"}`} />
    </>
  );
};

export default Navbar2;
