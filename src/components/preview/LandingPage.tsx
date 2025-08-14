import React, { useEffect } from "react";
import Button from "@/components/preview/Button";
import Section from "@/components/preview/Section";
import customize_image from "../../../public/customize_image.png";
import design_image from "../../../public/design_image.png";
import launch_image from "../../../public/launch_image.png";
import content_image from "../../../public/content_image.png";
import { useDesignState } from "@/context/DesignStateContext";
import Image from "next/image";
import { StaticImageData } from "next/image";
import { CaseSensitiveIcon, RocketIcon, Settings2Icon, BrushIcon } from "lucide-react";

interface FeatureItem {
  name: string;
  text: string;
  media?: { url: string; alt?: string };
}

interface FeatureItemProps {
  item: FeatureItem;
  orientation: "horizontal" | "vertical";
  className?: string;
  src: StaticImageData;
  icon: React.ReactNode;
}

const FeatureItem: React.FC<FeatureItemProps> = ({
  item,
  orientation,
  className,
  src,
  icon,
}) => {
  const isHorizontal = orientation === "horizontal";
  const { borderRadius, bodyFontSize, colors } = useDesignState();
  return (
    <div
      style={{ borderRadius: borderRadius.custom }}
      className={`overflow-hidden border border-gray-200 shadow-lg flex h-72 ${
        isHorizontal ? "flex-row p-6" : "flex-col px-6 pt-6"
      } ${className}`}
    >
      <div className="flex flex-col justify-center flex-1">
        <div
          className={`flex ${
            isHorizontal ? "flex-row" : "flex-col"
          } items-center gap-element mb-1`}
        >
          <span className="w-10 h-10 border rounded-md flex justify-center items-center" style={{ backgroundColor: colors.primary }}>{icon}</span>
          <h3 className="font-semibold text-lg">{item.name}</h3>
        </div>
        <p className={` ${!isHorizontal ? "text-center" : ""} text-gray-600`} style={{ fontSize: bodyFontSize }}>
          {item.text}
        </p>
      </div>

      {item.media?.url && (
        <div
          className={`relative bg-center bg-cover ${
            isHorizontal ? "w-2/5" : "h-1/2 w-full"
          }`}
        >
          <Image
            src={src}
            alt={item.media?.alt || item.name}
            fill
            style={{ objectFit: "contain" }}
          />
        </div>
      )}
    </div>
  );
};

const LandingPage: React.FC = () => {
  const {
    bodyFontSize,
    headingFontSize,
    spacing,
    borderRadius,
    fontFamily,
    colors,
  } = useDesignState();

  useEffect(() => {
    console.log(fontFamily);
  });

  return (
    <>
      <Section>
        <h1
          className="text-center font-bold"
          style={{
            fontSize: headingFontSize,
            marginBottom: spacing.title,
            color: colors.text,
          }}
        >
          Build Limitless Web Experiences Without Touching a Line of Code.
        </h1>

        <div className="w-full flex flex-col justify-between items-center">
          <p
            className="text-center"
            style={{ fontSize: bodyFontSize, color: colors.text }}
          >
            Empowering over <b>50,000+</b> creators worldwide — from solo
            founders to enterprise teams. Join them today.
          </p>
          <div className="flex" style={{ gap: spacing.element }}>
            <Button label="Try it for free" outline />
            <Button label="Live playground" />
          </div>
        </div>
      </Section>
      <Section className="text-black flex flex-col items-center">
        <h1
          className="text-center font-bold"
          style={{ marginBottom: spacing.title, fontSize: headingFontSize }}
        >
          What&apos;s going on?
        </h1>

        <div
          className="flex flex-col w-full max-w-6xl"
          style={{ gap: spacing.element }}
        >
          <div className="flex" style={{ gap: spacing.element }}>
            <FeatureItem
              item={{
                name: "Element Customization",
                text: "Fine-tune every detail of your site’s components — adjust border radius, spacing, typography, and more — all with instant visual feedback. Perfect for crafting a pixel-perfect design without touching code.",
                media: {
                  alt: "Editor Screenshot from Lorem Picsum",
                  url: "https://picsum.photos/800/400",
                },
              }}
              orientation="horizontal"
              className="flex-[2]"
              src={customize_image}
              icon={<Settings2Icon className="w-6 h-6" color="#ffffff" />}
            />
            <FeatureItem
              item={{
                name: "Easy to Start",
                text: "Launch your site in minutes. Download a ready-to-use ZIP package or deploy directly to Vercel with a single click.",
                media: {
                  alt: "Editor Screenshot from Lorem Picsum",
                  url: "https://picsum.photos/800/400",
                },
              }}
              orientation="vertical"
              className="flex-[1]"
              src={launch_image}
              icon={<RocketIcon className="w-6 h-6" color="#ffffff" />}
            />
          </div>
          <div className="flex" style={{ gap: spacing.element }}>
            <FeatureItem
              item={{
                name: "Content Integration",
                text: "Easily customize your site’s content by adding your own text directly in the builder.",
                media: {
                  alt: "Editor Screenshot from Lorem Picsum",
                  url: "https://picsum.photos/800/400",
                },
              }}
              orientation="vertical"
              className="flex-[1]"
              src={content_image}
              icon={<CaseSensitiveIcon className="w-6 h-6" color="#ffffff" />}
            />
            <FeatureItem
              item={{
                name: "Design Theme Control",
                text: "Effortlessly switch and personalize your site’s entire look with theme-based color palettes. From bold and vibrant to soft and minimal, you can instantly transform your design to match your brand identity.",
                media: {
                  alt: "Editor Screenshot from Lorem Picsum",
                  url: "https://picsum.photos/800/400",
                },
              }}
              orientation="horizontal"
              className="flex-[2]"
              src={design_image}
              icon={<BrushIcon className="w-6 h-6" color="#ffffff" />}
            />
          </div>
        </div>
      </Section>
    </>
  );
};

export default LandingPage;
