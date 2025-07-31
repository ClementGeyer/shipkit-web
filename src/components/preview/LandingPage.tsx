import React, { useEffect } from "react";
import Button from "@/components/preview/Button";
import Section from "@/components/preview/Section";
import Card from "@/components/preview/Card";
import Image from "next/image";
import feature1 from "../../../public/feature_sample1.png";
import feature2 from "../../../public/stockholm.jpg";
import feature3 from "../../../public/feature_sample3.png";
import { useDesignState } from "@/context/DesignStateContext";

const LandingPage: React.FC = () => {
  const { bodyFontSize, headingFontSize, spacing, borderRadius, fontFamily, colors } =
    useDesignState();

    useEffect(() => {
      console.log(fontFamily)
    })

  return (
    <>
      <Section>
        <h1
          className="text-center font-bold"
          style={{ fontSize: headingFontSize, marginBottom: spacing.title, color: colors.text }}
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
      <Section>
        <h2
          className="text-center font-bold"
          style={{ fontSize: headingFontSize, marginBottom: spacing.title, color: colors.text }}
        >
          Features
        </h2>
        <div
          className="flex flex-row justify-center text-center"
          style={{ gap: spacing.element, color: colors.text }}
        >
          <Card outline>
            <div className="flex flex-col items-center">
              <Image
                alt="image"
                src={feature2}
                className="w-full h-auto"
                style={{
                  borderTopLeftRadius: borderRadius.custom,
                  borderTopRightRadius: borderRadius.custom,
                }}
              />
              <h3 style={{ fontSize: headingFontSize }}>Feature 1</h3>
              <p className="p-4" style={{ fontSize: bodyFontSize }}>
                Empowering over 50,000+ creators worldwide — from solo founders
                to enterprise teams. Join them today. and description of first
                features
              </p>
            </div>
          </Card>
          <Card outline>
            <div className="flex flex-col items-center">
              <Image
                alt="image"
                src={feature2}
                className="w-full h-auto"
                style={{
                  borderTopLeftRadius: borderRadius.custom,
                  borderTopRightRadius: borderRadius.custom,
                }}
              />
              <h3 style={{ fontSize: headingFontSize }}>Feature 1</h3>
              <p className="p-4" style={{ fontSize: bodyFontSize }}>
                Empowering over 50,000+ creators worldwide — from solo founders
                to enterprise teams. Join them today. and description of first
                features
              </p>
            </div>
          </Card> 
        </div>
      </Section>
    </>
  );
};

export default LandingPage;
