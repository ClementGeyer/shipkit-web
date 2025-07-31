import React from "react";
import FontLoader from "@/context/FontLoader";
import Navbar from "@/components/preview/Navbar";
import Footer from "@/components/preview/Footer";
import LandingPage from "@/components/preview/LandingPage";
import { useDesignState } from "@/context/DesignStateContext";

const WebsitePreview: React.FC = () => {
  const { fontFamily } = useDesignState();

  return (
    <FontLoader font={fontFamily}>
      <div className="website-preview h-[90vh] w-[50vw] border border-black rounded-xl overflow-y-scroll shadow-xl">
        <Navbar />
        <LandingPage />
        <Footer />
      </div>
    </FontLoader>
  );
};

export default WebsitePreview;
