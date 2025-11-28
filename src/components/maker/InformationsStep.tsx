import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useDesignState } from "@/context/DesignStateContext";
import { ChevronDown, ChevronUp, Upload, X } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";

interface InformationsStepProps {
  step: number;
  setStep: (value: number) => void;
}

const InformationsStep: React.FC<InformationsStepProps> = ({
  step,
  setStep,
}) => {
  const { projectName, projectDescription, setDesignState } = useDesignState();
  const [designProjectName, setProjectName] = useState(projectName);
  const [designProjectDescription, setProjectDescription] = useState(projectDescription);
  const [isExpanded, setIsExpanded] = useState(true);
  const [logo, setLogo] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  const [showError, setShowError] = useState({
    designProjectName: false,
    designProjectDescription: false,
  });

  const handleNextStep = () => {
    const errors = {
      designProjectName: designProjectName.trim() === "",
      designProjectDescription: designProjectDescription.trim() === "",
    };

    setShowError(errors);

    const hasError = Object.values(errors).some((val) => val);
    if (!hasError) {
      if (logo) {
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64String = reader.result as string;
          setDesignState({
            projectName: designProjectName,
            projectDescription: designProjectDescription,
            logo: base64String,
          });
          setStep(step + 1);
        };
        reader.readAsDataURL(logo);
      } else {
        setDesignState({
          projectName: designProjectName,
          projectDescription: designProjectDescription,
          logo: null,
        });
        setStep(step + 1);
      }
    }
  };

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  const handleLogoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      setLogo(file);
      const previewUrl = URL.createObjectURL(file);
      setLogoPreview(previewUrl);
    }
  };

  const handleRemoveLogo = () => {
    setLogo(null);
    if (logoPreview) {
      URL.revokeObjectURL(logoPreview);
    }
    setLogoPreview(null);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto scrollbar-gutter-stable px-4">
        <Card className="w-full mx-auto bg-muted">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-xl">Basic Informations</CardTitle>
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
              isExpanded ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
            )}
          >
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="project-name">Project name</Label>
                <Input
                  id="project-name"
                  value={designProjectName}
                  onChange={(e) => {
                    setProjectName(e.target.value);
                    setShowError((prev) => ({
                      ...prev,
                      designProjectName: false,
                    }));
                  }}
                  className={cn(
                    "bg-background border-background",
                    showError.designProjectName && "border-red-500"
                  )}
                  placeholder="Enter your project name"
                />
                {showError.designProjectName && (
                  <p className="text-sm text-red-500">Project name is required</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="project-description">Description</Label>
                <Input
                  id="project-description"
                  value={designProjectDescription}
                  onChange={(e) => {
                    setProjectDescription(e.target.value);
                    setShowError((prev) => ({
                      ...prev,
                      designProjectDescription: false,
                    }));
                  }}
                  className={cn(
                    "bg-background border-background",
                    showError.designProjectDescription && "border-red-500"
                  )}
                  placeholder="Enter project description"
                />
                {showError.designProjectDescription && (
                  <p className="text-sm text-red-500">Description is required</p>
                )}
              </div>
              <div className="space-y-2">
                <Label>Logo</Label>
                {logoPreview ? (
                  <div className="flex items-center gap-3 p-3 border border-background rounded-md bg-background">
                    <div className="relative">
                      <div className="h-12 w-12 relative">
                        <Image
                          src={logoPreview}
                          alt="Logo preview"
                          fill
                          className="object-contain rounded"
                          unoptimized
                        />
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="h-5 w-5 absolute -top-2 -right-2 bg-muted rounded-full border border-background"
                        onClick={handleRemoveLogo}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{logo?.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {(logo?.size && (logo.size / 1024).toFixed(1)) || 0} KB
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-background rounded-md p-6 text-center hover:border-muted-foreground/50 transition-colors cursor-pointer bg-background">
                    <Input
                      type="file"
                      id="logo"
                      accept="image/*"
                      className="hidden"
                      onChange={handleLogoUpload}
                    />
                    <Label
                      htmlFor="logo"
                      className="flex flex-col items-center gap-2 cursor-pointer"
                    >
                      <Upload className="h-6 w-6 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">Upload Logo</p>
                        <p className="text-xs text-muted-foreground">
                          PNG, JPG, SVG up to 5MB
                        </p>
                      </div>
                    </Label>
                  </div>
                )}
              </div>
            </CardContent>
          </div>
        </Card>
      </div>
      <div className="flex justify-end mt-4 p-4">
        <Button onClick={handleNextStep}>Next step</Button>
      </div>
    </div>
  );
};

export default InformationsStep;