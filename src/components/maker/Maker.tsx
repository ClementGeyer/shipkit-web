"use client";
import React, { useState, useRef, useEffect } from "react";
import InformationsStep from "@/components/maker/InformationsStep";
import DesignStep from "@/components/maker/DesignStep";
import WebsitePreview from "@/components/maker/WebsitePreview";
import DownloadDeployStep from "@/components/maker/DownloadDeployStep";
import {
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { GripVertical } from "lucide-react";

const Maker: React.FC = () => {
  const [step, setStep] = useState(1);
  const [sidebarWidth, setSidebarWidth] = useState(40);
  const [isResizing, setIsResizing] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

  const getStepTitle = () => {
    switch (step) {
      case 0:
        return "Informations";
      case 1:
        return "Design";
      case 2:
        return "Download & Deploy";
      default:
        return "Website Builder";
    }
  };

  const startResizing = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
  };

  const stopResizing = () => {
    setIsResizing(false);
  };

  const resize = (e: MouseEvent) => {
    if (isResizing && sidebarRef.current) {
      const newWidth = (e.clientX / window.innerWidth) * 100;
      const MIN_WIDTH = 25;
      const MAX_WIDTH = 45;
      const constrainedWidth = Math.min(
        Math.max(newWidth, MIN_WIDTH),
        MAX_WIDTH
      );
      setSidebarWidth(constrainedWidth);
    }
  };

  useEffect(() => {
  if (isResizing) {
    window.addEventListener("mousemove", resize);
    window.addEventListener("mouseup", stopResizing);

    return () => {
      window.removeEventListener("mousemove", resize);
      window.removeEventListener("mouseup", stopResizing);
    };
  } else {
    return () => {};
  }
}, [isResizing]);

  useEffect(() => {
    if (isResizing) {
      document.body.style.userSelect = "none";
      document.body.style.cursor = "col-resize";
    } else {
      document.body.style.userSelect = "";
      document.body.style.cursor = "";
    }
  }, [isResizing]);

  return (
    <div className="flex flex-1 flex-row h-screen relative">
      <div
        ref={sidebarRef}
        className="flex flex-col border-r bg-background relative z-10 transition-all duration-200"
        style={{
          width: `${sidebarWidth}vw`,
          transition: isResizing ? "none" : "width 200ms ease-in-out",
        }}
      >
        <CardHeader className="p-6 border-b bg-card text-center">
          <CardTitle className="text-2xl font-bold">{getStepTitle()}</CardTitle>
        </CardHeader>

        <CardContent className="flex-1 p-6 overflow-hidden bg-background">
          <div className="h-full flex flex-col">
            {step === 0 && <InformationsStep step={step} setStep={setStep} />}
            {step === 1 && <DesignStep step={step} setStep={setStep} />}
            {step === 2 && <DownloadDeployStep />}
          </div>
        </CardContent>

        <CardFooter className="p-4 border-t bg-card">
          <div className="text-sm text-muted-foreground text-center w-full">
            Step {step + 1} of 3
          </div>
        </CardFooter>

        <div
          className="absolute top-0 -right-2 w-4 h-full cursor-col-resize flex items-center justify-center z-20 group"
          onMouseDown={startResizing}
        >
          <div className="w-1.5 h-24 bg-muted-foreground/30 rounded-full group-hover:bg-primary group-active:bg-primary transition-all duration-200 flex items-center justify-center">
            <GripVertical className="h-4 w-4 text-muted-foreground/50 group-hover:text-primary group-active:text-primary transition-colors" />
          </div>
        </div>
      </div>

      <div
        className="flex-1 flex justify-center items-center bg-muted transition-all duration-200"
        style={{
          width: `${100 - sidebarWidth}vw`,
          transition: isResizing ? "none" : "width 200ms ease-in-out",
        }}
      >
        <WebsitePreview step={step} />
      </div>

      {isResizing && <div className="fixed inset-0 z-10 cursor-col-resize" />}
    </div>
  );
};

export default Maker;
