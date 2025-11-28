"use client";

import React, { useState } from "react";
import JSZip from "jszip";
import { saveAs } from "file-saver";
import { files } from "@/config/generatedSite";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataList } from "@chakra-ui/react";
import { useDesignState } from "@/context/DesignStateContext";
import Image from "next/image";

interface OverviewStepProps {
  step: number;
  setStep: (value: number) => void;
}

const OverviewStep: React.FC<OverviewStepProps> = ({ step, setStep }) => {
  const {
    projectName,
    projectDescription,
    bodyFontSize,
    borderRadius,
    fontFamily,
    headingFontSize,
    primaryColor,
    secondaryColor,
    spacing,
    logo,
  } = useDesignState();

  const [repoName, setRepoName] = useState("test-nextjs-generated");
  const [gitHubToken, setGitHubToken] = useState(
    process.env.NEXT_PUBLIC_GITHUB_TOKEN || ""
  );
  const [repoLink, setRepoLink] = useState("");
  const [vercelLink, setVercelLink] = useState("");
  const [isExpanded, setIsExpanded] = useState(true);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  const deployProject = async () => {
    const res = await fetch("/api/push-to-github", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ repoName, token: gitHubToken }),
    });

    const data = await res.json();
    if (data.error) return alert("Error: " + JSON.stringify(data));

    setRepoLink(data.repoUrl);
    setVercelLink(data.vercelDeploy);
  };

  const handleDownload = async () => {
    const zip = new JSZip();
    for (const [path, content] of Object.entries(files)) {
      zip.file(path, content);
    }
    const blob = await zip.generateAsync({ type: "blob" });
    saveAs(blob, "nextjs-project.zip");
  };

  const informationsData = [
    { label: "Project name", value: projectName, type: "text" },
    { label: "Project description", value: projectDescription, type: "text" },
    { label: "Logo", value: logo, type: "image" },
  ];

  const colorsData = [
    { label: "Primary color", value: primaryColor, type: "color" },
    { label: "Secondary color", value: secondaryColor, type: "color" },
  ];

  const typographyData = [
    { label: "Font family", value: fontFamily, type: "text" },
    { label: "Heading size", value: headingFontSize, type: "number" },
    { label: "Text size", value: bodyFontSize, type: "number" },
  ];

  const spacingData = [
    { label: "Section", value: spacing.section, type: "number" },
    { label: "Element", value: spacing.element, type: "number" },
    { label: "Title", value: spacing.title, type: "number" },
  ];

  const borderradiusData = [
    { label: "Border radius", value: borderRadius, type: "number" },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto scrollbar-gutter-stable px-4">
        <Card className="w-full mx-auto bg-muted">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-xl">Informations</CardTitle>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 hover:bg-muted-foreground/20 transition-colors"
              onClick={toggleExpanded}
            >
              {isExpanded ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </Button>
          </CardHeader>

          <div
            className={cn(
              "overflow-hidden transition-all duration-300 ease-in-out",
              isExpanded ? "opacity-100" : "max-h-0 opacity-0"
            )}
          >
            <CardContent className="space-y-6">
              <p>Informations</p>
              <DataList.Root orientation="horizontal">
                {informationsData.map((item, index) => (
                  <React.Fragment key={index}>
                    <DataList.Item key={index}>
                      <DataList.ItemLabel>{item.label}</DataList.ItemLabel>
                      <DataList.ItemValue>
                        {item.type === "image" && item.value ? (
                          <div className="flex items-center gap-2">
                            <div className="h-6 w-6 relative">
                              <Image
                                src={item.value}
                                alt="Logo"
                                fill
                                className="object-contain"
                                unoptimized
                              />
                            </div>
                          </div>
                        ) : (
                          item.value || "Not set"
                        )}
                      </DataList.ItemValue>
                    </DataList.Item>
                  </React.Fragment>
                ))}
              </DataList.Root>
              <hr className="border-gray-300 my-2" />
              <p>Colors</p>
              <DataList.Root orientation="horizontal">
                {colorsData.map((item, index) => (
                  <React.Fragment key={index}>
                    <DataList.Item>
                      <DataList.ItemLabel>{item.label}</DataList.ItemLabel>
                      <DataList.ItemValue>
                        {item.type === "color" ? (
                          <div className="flex items-center gap-2">
                            <div
                              className="w-4 h-4 rounded border"
                              style={{ backgroundColor: item.value }}
                            />
                            {item.value}
                          </div>
                        ) : (
                          item.value
                        )}
                      </DataList.ItemValue>
                    </DataList.Item>
                  </React.Fragment>
                ))}
              </DataList.Root>
              <hr className="border-gray-300 my-2" />
              <p>Typography</p>
              <DataList.Root orientation="horizontal">
                {typographyData.map((item, index) => (
                  <React.Fragment key={index}>
                    <DataList.Item>
                      <DataList.ItemLabel>{item.label}</DataList.ItemLabel>
                      <DataList.ItemValue>
                        {item.value} {item.type === "number" ? "px" : ""}
                      </DataList.ItemValue>
                    </DataList.Item>
                  </React.Fragment>
                ))}
              </DataList.Root>
              <hr className="border-gray-300 my-2" />
              <p>Spacing</p>
              <DataList.Root orientation="horizontal">
                {spacingData.map((item, index) => (
                  <React.Fragment key={index}>
                    <DataList.Item>
                      <DataList.ItemLabel>{item.label}</DataList.ItemLabel>
                      <DataList.ItemValue>{item.value} px</DataList.ItemValue>
                    </DataList.Item>
                  </React.Fragment>
                ))}
              </DataList.Root>
              <hr className="border-gray-300 my-2" />
              <p>Border Radius</p>
              <DataList.Root orientation="horizontal">
                {borderradiusData.map((item, index) => (
                  <React.Fragment key={index}>
                    <DataList.Item>
                      <DataList.ItemLabel>{item.label}</DataList.ItemLabel>
                      <DataList.ItemValue>{item.value} px</DataList.ItemValue>
                    </DataList.Item>
                  </React.Fragment>
                ))}
              </DataList.Root>
            </CardContent>
          </div>
        </Card>
      </div>

      <div className="flex justify-between mt-4 p-4">
        <Button onClick={() => setStep(step - 1)}>Back</Button>
        <div className="flex justify-end gap-4">
          <Button onClick={handleDownload}>Download Project</Button>
          <Button onClick={deployProject}>Deploy to GitHub</Button>
        </div>
      </div>

      {repoLink && (
        <div className="p-4 border-t bg-background/50">
          <div className="space-y-2">
            <p className="text-sm">
              Repo created:{" "}
              <a
                href={repoLink}
                target="_blank"
                className="text-blue-600 hover:underline"
              >
                {repoLink}
              </a>
            </p>
            <p className="text-sm">
              Deploy to Vercel:{" "}
              <a
                href={vercelLink}
                target="_blank"
                className="text-blue-600 hover:underline"
              >
                {vercelLink}
              </a>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default OverviewStep;
