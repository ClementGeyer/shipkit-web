import React from "react";
import Navbar from "@/components/preview/Navbar";
import Footer from "@/components/preview/Footer";
import LandingPage from "./preview/LandingPage";

const WebsitePreview: React.FC = () => {
  return (
    <div className="h-[90vh] w-[50vw] border border-black rounded-xl overflow-y-scroll shadow-xl">
        <Navbar />
        <LandingPage />
        <Footer />
    </div>
  );
};

export default WebsitePreview;
