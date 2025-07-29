import Image from "next/image";
import { siteConfig } from "@/config/site";

const Footer: React.FC = () => {
  return (
    <footer className="px-16 pt-7 text-black">
      <div className="flex flex-row justify-between items-center">
        <a href={siteConfig.url}>
          <div className="flex flex-col">
            <div className="justify-center flex h-fit items-center gap-element">
              <Image src={"/favicon.ico"} alt={"Logo"} width={30} height={30} />
              <p className="text-heading">{siteConfig.title}</p>
            </div>
            <p className="text-body">{siteConfig.description}</p>
          </div>
        </a>
        <div>
          <h2 className="text-heading text-center">
            Socials
          </h2>
          <div className="text-body flex flex-col gap-gap_md">
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary hover:font-bold opacity-70"
              >
                YouTube
              </a>
          </div>
        </div>
      </div>
      <p className="text-body text-center">Copyright © 2022–2025 WebQuick Inc. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
