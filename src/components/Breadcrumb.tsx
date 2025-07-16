import React from "react";

const Breadcrumb: React.FC = () => {
  return (
    <div className="h-16 w-[30vw] border border-black rounded-xl flex flex-row justify-around items-center shadow-xl">
        <p>Informations</p>
        <p>&gt;</p>
        <p>Design</p>
        <p>&gt;</p>
        <p>Sections</p>
        <p>&gt;</p>
        <p>Overview</p>
    </div>
  );
}

export default Breadcrumb;
