"use client";

import ButtonLink from "@/components/preview/ButtonLink";
import Card from "@/components/preview/Card";
import Media from "@/components/preview/Media";

const FeaturesMultiple: React.FC = () => {
  return (
    <div className="text-black text-center flex flex-wrap flex-col justify-center items-center gap-2">
      <h1 className="text-heading font-bold">Features</h1>
      <p className="text-body mb-1">The text of a feature</p>
      <div className="gap-4 flex flex-wrap justify-center items-center">
        <Card className="flex flex-col text-white" size="sm">
          <Media
            type="image"
            alt="placeholder_feature1"
            url="https://picsum.photos/800/400"
            className="lg:rounded-t-lg rounded-t-md"
          />
          <div className="flex flex-col justify-between flex-grow p-2 gap-3">
            <div className="flex flex-col gap-3">
              <h1 className="lg:text-title text-body">First feature</h1>
              <p className="opacity-60 md:text-small text-extraSmall">
                Text of first feature
              </p>
            </div>
            <div className="mt-1 flex justify-center w-full">
              <ButtonLink
                label="Click here"
                href="#"
                style="outline"
                invert
                size="sm"
              />
            </div>
          </div>
        </Card>

        <Card className="flex flex-col text-white" size="sm">
          <Media
            type="image"
            alt="placeholder_feature1"
            url="https://picsum.photos/800/400"
            className="lg:rounded-t-lg rounded-t-md"
          />
          <div className="flex flex-col justify-between flex-grow p-2 gap-3">
            <div className="flex flex-col gap-3">
              <h1 className="lg:text-title text-body">First feature</h1>
              <p className="opacity-60 md:text-small text-extraSmall">
                Text of first feature
              </p>
            </div>
            <div className="mt-1 flex justify-center w-full">
              <ButtonLink
                label="Click here"
                href="#"
                style="outline"
                invert
                size="sm"
              />
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default FeaturesMultiple;
