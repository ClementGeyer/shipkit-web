import React from "react";
import Breadcrumb from "@/components/Breadcrumb";
import InformationsStep from "@/components/InformationsStep";
import DesignStep from "@/components/DesignStep";
import WebsitePreview from "@/components/WebsitePreview";

const Maker: React.FC = () => {
  return (
    <div>
      <div className="m-10">
        <Breadcrumb />
      </div>
      <div className="flex flex-row">
        <div className="w-[50vw] m-20 flex flex-col gap-10">
            <InformationsStep />
            <hr />
            <DesignStep />
        </div>
        <div className="w-[50vw] mx-20">
            <WebsitePreview />
        </div>
      </div>
    </div>
  );
};

export default Maker;
