import React from "react";
import FontLoader from "@/context/FontLoader";
import Navbar from "@/components/preview/Navbar";
import Footer from "@/components/preview/Footer";
import LandingPage from "@/components/preview/LandingPage";
import { useDesignState } from "@/context/DesignStateContext";

interface WebsitePreviewProps {
  step: number;
}

const WebsitePreview: React.FC<WebsitePreviewProps> = () => {
  const { fontFamily } = useDesignState();

  return (
    <FontLoader font={fontFamily}>
      <div className="h-full border border-gray-300 rounded-xl overflow-y-auto">
        <div className="min-h-full">
          <Navbar />
          <LandingPage />
          <Footer />
        </div>
      </div>
    </FontLoader>
  );
};

export default WebsitePreview;
