import Image from "next/image";
import { siteConfig } from "@/config/site";
import { useDesignState } from "@/context/DesignStateContext";

const Footer: React.FC = () => {
  const { headingFontSize, bodyFontSize, primaryColor } = useDesignState();

  return (
    <footer className="px-16 pt-7 text-black">
      <div className="flex flex-row justify-between items-center">
        <a href={siteConfig.url}>
          <div className="flex flex-col">
            <div
              className="justify-center flex h-fit items-center gap-2"
              style={{ fontSize: bodyFontSize }}
            >
              <Image src={"/favicon.ico"} alt={"Logo"} width={30} height={30} />
              <p style={{ fontSize: headingFontSize }}>{siteConfig.title}</p>
            </div>
            <p style={{ fontSize: bodyFontSize }}>{siteConfig.description}</p>
          </div>
        </a>
        <div>
          <h2 className="text-center" style={{ fontSize: headingFontSize }}>
            Socials
          </h2>
          <div
            className="flex flex-col gap-1"
            style={{ fontSize: bodyFontSize }}
          >
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--dynamic-color)]"
              style={{ "--dynamic-color": primaryColor } as React.CSSProperties}
            >
              YouTube
            </a>
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--dynamic-color)]"
              style={{ "--dynamic-color": primaryColor } as React.CSSProperties}
            >
              YouTube
            </a>
          </div>
        </div>
      </div>
      <p className="text-center" style={{ fontSize: bodyFontSize }}>
        Copyright © 2022–2025 WebQuick Inc. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
