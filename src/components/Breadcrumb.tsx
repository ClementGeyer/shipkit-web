import React from "react";

interface BreadcrumbProps {
    step: number;
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({step}) => {
  return (
    <div className="h-16 w-[30vw] border border-black rounded-xl flex flex-row justify-around items-center shadow-xl dark:border-white">
        <p className={`${step >= 0 && "text-primary"}`}>Informations</p>
        <p>&gt;</p>
        <p className={`${step >= 1 && "text-primary"}`}>Design</p>
        <p>&gt;</p>
        <p className={`${step >= 2 && "text-primary"}`}>Sections</p>
        <p>&gt;</p>
        <p className={`${step >= 3 && "text-primary"}`}>Overview</p>
    </div>
  );
}

export default Breadcrumb;
