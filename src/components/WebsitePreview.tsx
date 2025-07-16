import React from "react";
import FeaturesMultiple from "@/components/preview/FeaturesMultiple";
import Navbar from "@/components/preview/Navbar";
import Hero from "@/components/preview/Hero";

const WebsitePreview: React.FC = () => {
  return (
    <div className="h-[80vh] border border-black rounded-xl p-10 overflow-y-scroll shadow-xl">
        <Navbar />
        <Hero />
        <FeaturesMultiple />
    </div>
  );
};

export default WebsitePreview;
