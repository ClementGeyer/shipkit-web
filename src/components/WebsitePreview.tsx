import React from "react";
import FeaturesMultiple from "@/components/preview/FeaturesMultiple";
import Navbar from "@/components/preview/Navbar";

const WebsitePreview: React.FC = () => {
  return (
    <div className="h-[80vh] bg-white border border-black rounded-xl">
        <Navbar />
        <FeaturesMultiple />
    </div>
  );
};

export default WebsitePreview;
