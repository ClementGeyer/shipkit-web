import React from "react";
import FontLoader from "@/context/FontLoader";
import Navbar from "@/components/preview/Navbar";
import Footer from "@/components/preview/Footer";
import LandingPage from "@/components/preview/LandingPage";
import { useDesignState } from "@/context/DesignStateContext";

interface WebsitePreviewProps {
  step: number;
}


const WebsitePreview: React.FC<WebsitePreviewProps> = ({ step }) => {
  const { fontFamily } = useDesignState();

  return (
    <FontLoader font={fontFamily}>
      <div className={`website-preview ${step < 3 ? "h-[90vh] w-[50vw]" : "w-[90vw] h-[75vh]"} border border-black dark:border-white rounded-xl overflow-y-scroll shadow-xl`}>
        <Navbar />
        <LandingPage />
        <Footer />
      </div>
    </FontLoader>
  );
};

export default WebsitePreview;
