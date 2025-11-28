import React, { useState } from "react";
import { useDesignState } from "@/context/DesignStateContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  ColorPicker,
  HStack,
  Portal,
  parseColor,
  Code,
  Slider,
} from "@chakra-ui/react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface DesignStepProps {
  step: number;
  setStep: (value: number) => void;
}

const optionsFont = [
  "Arial",
  "Monospace",
  "Inter",
  "Josefin Sans",
  "Roboto",
  "Open Sans",
  "Rubik",
  "DM Sans",
  "Poppins",
  "Lato",
  "Nunito",
  "Ubuntu",
  "Ranade",
  "Source Sans Pro",
  "Work Sans",
  "Manrope",
  "Object Sans",
  "Raleway",
  "Montserrat",
  "Playfair Display",
  "Libre Baskerville",
  "Soria",
  "Neuton",
  "Lora",
  "Sreda",
  "Arvo",
];

const DesignStep: React.FC<DesignStepProps> = ({ step, setStep }) => {
  const {
    bodyFontSize,
    headingFontSize,
    borderRadius,
    fontFamily,
    spacing,
    primaryColor,
    secondaryColor,
    setDesignState,
  } = useDesignState();

  const [isColorsExpanded, setIsColorsExpanded] = useState(true);
  const [isSizingExpanded, setIsSizingExpanded] = useState(false);
  const [isSpacingExpanded, setIsSpacingExpanded] = useState(false);
  const [isBorderRadiusExpanded, setIsBorderRadiusExpanded] = useState(false);
  const [isFontExpanded, setIsFontExpanded] = useState(false);

  const [localFontFamily, setLocalFontFamily] = useState<string>(fontFamily);
  const [localPrimaryColor, setLocalPrimaryColor] =
    useState<string>(primaryColor);
  const [localSecondaryColor, setLocalSecondaryColor] =
    useState<string>(secondaryColor);

  const [sliderHeadingText, setSliderHeadingText] = useState(headingFontSize);
  const [sliderBodyText, setSliderBodyText] = useState(bodyFontSize);
  const [sliderSpacingSection, setSliderSpacingSection] = useState(
    spacing.section
  );
  const [sliderSpacingElement, setSliderSpacingElement] = useState(
    spacing.element
  );
  const [sliderSpacingTitle, setSliderSpacingTitle] = useState(spacing.title);
  const [sliderBorderRadius, setSliderBorderRadius] = useState(borderRadius);

  const toggleColorsExpanded = () => {
    setIsColorsExpanded(!isColorsExpanded);
  };
  const toggleSizingExpanded = () => {
    setIsSizingExpanded(!isSizingExpanded);
  };
  const toggleSpacingExpanded = () => {
    setIsSpacingExpanded(!isSpacingExpanded);
  };
  const toggleBorderRadiusExpanded = () => {
    setIsBorderRadiusExpanded(!isBorderRadiusExpanded);
  };
  const toggleFontExpanded = () => {
    setIsFontExpanded(!isFontExpanded);
  };

  function rgbToHex(rgbString: string): string {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    if (!ctx) {
      return "#000000";
    }

    ctx.fillStyle = rgbString;
    const computedColor = ctx.fillStyle;

    return computedColor;
  }

  const handleNextStep = () => {
    const hexPrimaryColor = rgbToHex(localPrimaryColor);
    const hexSecondaryColor = rgbToHex(localSecondaryColor);

    console.log(hexPrimaryColor, hexSecondaryColor);

    setDesignState({
      bodyFontSize: sliderBodyText,
      headingFontSize: sliderHeadingText,
      spacing: {
        section: sliderSpacingSection,
        element: sliderSpacingElement,
        title: sliderSpacingTitle,
      },
      borderRadius: sliderBorderRadius,
      fontFamily: localFontFamily,
      primaryColor: hexPrimaryColor.toString(),
      secondaryColor: hexSecondaryColor.toString(),
    });
    setStep(step + 1);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto scrollbar-gutter-stable px-4">
        <div className="flex flex-col gap-4">
          <Card className="w-full mx-auto bg-muted">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-xl">Colors</CardTitle>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 hover:bg-muted-foreground/20 transition-colors"
                onClick={toggleColorsExpanded}
              >
                {isColorsExpanded ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </Button>
            </CardHeader>

            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                isColorsExpanded
                  ? "max-h-[500px] opacity-100"
                  : "max-h-0 opacity-0"
              )}
            >
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <ColorPicker.Root
                    defaultValue={parseColor(localPrimaryColor)}
                    maxW="200px"
                    onValueChange={(val) =>
                      setLocalPrimaryColor(val.valueAsString)
                    }
                  >
                    <ColorPicker.HiddenInput />
                    <ColorPicker.Label>Primary color</ColorPicker.Label>
                    <ColorPicker.Control>
                      <ColorPicker.Input className="bg-black px-2 rounded-lg" />
                      <ColorPicker.Trigger />
                    </ColorPicker.Control>
                    <Portal>
                      <ColorPicker.Positioner>
                        <ColorPicker.Content>
                          <ColorPicker.Area />
                          <HStack>
                            <ColorPicker.EyeDropper
                              size="xs"
                              variant="outline"
                            />
                            <ColorPicker.Sliders />
                          </HStack>
                        </ColorPicker.Content>
                      </ColorPicker.Positioner>
                    </Portal>
                  </ColorPicker.Root>

                  <ColorPicker.Root
                    defaultValue={parseColor(secondaryColor)}
                    maxW="200px"
                    onValueChange={(val) =>
                      setLocalSecondaryColor(val.valueAsString)
                    }
                  >
                    <ColorPicker.HiddenInput />
                    <ColorPicker.Label>Secondary color</ColorPicker.Label>
                    <ColorPicker.Control>
                      <ColorPicker.Input className="bg-black px-2 rounded-lg" />
                      <ColorPicker.Trigger />
                    </ColorPicker.Control>
                    <Portal>
                      <ColorPicker.Positioner>
                        <ColorPicker.Content>
                          <ColorPicker.Area />
                          <HStack>
                            <ColorPicker.EyeDropper
                              size="xs"
                              variant="outline"
                            />
                            <ColorPicker.Sliders />
                          </HStack>
                        </ColorPicker.Content>
                      </ColorPicker.Positioner>
                    </Portal>
                  </ColorPicker.Root>
                </div>
              </CardContent>
            </div>
          </Card>

          <Card className="w-full mx-auto bg-muted">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-xl">Sizing</CardTitle>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 hover:bg-muted-foreground/20 transition-colors"
                onClick={toggleSizingExpanded}
              >
                {isSizingExpanded ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </Button>
            </CardHeader>

            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                isSizingExpanded
                  ? "max-h-[500px] opacity-100"
                  : "max-h-0 opacity-0"
              )}
            >
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Code className="bg-black">{sliderHeadingText}</Code>
                  <Slider.Root
                    value={sliderHeadingText}
                    width="200px"
                    onValueChange={(val) => setSliderHeadingText(val.value)}
                  >
                    <Slider.Label>Heading Text</Slider.Label>
                    <Slider.Control>
                      <Slider.Track className="bg-black">
                        <Slider.Range />
                      </Slider.Track>
                      <Slider.Thumbs className="bg-white" />
                    </Slider.Control>
                  </Slider.Root>

                  <Code className="bg-black">{sliderBodyText}</Code>
                  <Slider.Root
                    value={sliderBodyText}
                    width="200px"
                    onValueChange={(val) => setSliderBodyText(val.value)}
                  >
                    <Slider.Label>Body Text</Slider.Label>
                    <Slider.Control>
                      <Slider.Track className="bg-black">
                        <Slider.Range />
                      </Slider.Track>
                      <Slider.Thumbs className="bg-white" />
                    </Slider.Control>
                  </Slider.Root>
                </div>
              </CardContent>
            </div>
          </Card>

          <Card className="w-full mx-auto bg-muted">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-xl">Spacing</CardTitle>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 hover:bg-muted-foreground/20 transition-colors"
                onClick={toggleSpacingExpanded}
              >
                {isSpacingExpanded ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </Button>
            </CardHeader>

            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                isSpacingExpanded
                  ? "max-h-[500px] opacity-100"
                  : "max-h-0 opacity-0"
              )}
            >
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Code className="bg-black">{sliderSpacingSection}</Code>
                  <Slider.Root
                    value={sliderSpacingSection}
                    width="200px"
                    onValueChange={(val) => setSliderSpacingSection(val.value)}
                  >
                    <Slider.Label>Section</Slider.Label>
                    <Slider.Control>
                      <Slider.Track className="bg-black">
                        <Slider.Range />
                      </Slider.Track>
                      <Slider.Thumbs className="bg-white" />
                    </Slider.Control>
                  </Slider.Root>

                  <Code className="bg-black">{sliderSpacingElement}</Code>
                  <Slider.Root
                    value={sliderSpacingElement}
                    width="200px"
                    onValueChange={(val) => setSliderSpacingElement(val.value)}
                  >
                    <Slider.Label>Element</Slider.Label>
                    <Slider.Control>
                      <Slider.Track className="bg-black">
                        <Slider.Range />
                      </Slider.Track>
                      <Slider.Thumbs className="bg-white" />
                    </Slider.Control>
                  </Slider.Root>

                  <Code className="bg-black">{sliderSpacingTitle}</Code>
                  <Slider.Root
                    value={sliderSpacingTitle}
                    width="200px"
                    onValueChange={(val) => setSliderSpacingTitle(val.value)}
                  >
                    <Slider.Label>Title</Slider.Label>
                    <Slider.Control>
                      <Slider.Track className="bg-black">
                        <Slider.Range />
                      </Slider.Track>
                      <Slider.Thumbs className="bg-white" />
                    </Slider.Control>
                  </Slider.Root>
                </div>
              </CardContent>
            </div>
          </Card>

          <Card className="w-full mx-auto bg-muted">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-xl">Border radius</CardTitle>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 hover:bg-muted-foreground/20 transition-colors"
                onClick={toggleBorderRadiusExpanded}
              >
                {isBorderRadiusExpanded ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </Button>
            </CardHeader>

            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                isBorderRadiusExpanded
                  ? "max-h-[500px] opacity-100"
                  : "max-h-0 opacity-0"
              )}
            >
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Code className="bg-black">{sliderBorderRadius}</Code>
                  <Slider.Root
                    value={sliderBorderRadius}
                    width="200px"
                    onValueChange={(val) => setSliderBorderRadius(val.value)}
                  >
                    <Slider.Label>Border radius</Slider.Label>
                    <Slider.Control>
                      <Slider.Track className="bg-black">
                        <Slider.Range />
                      </Slider.Track>
                      <Slider.Thumbs className="bg-white" />
                    </Slider.Control>
                  </Slider.Root>
                </div>
              </CardContent>
            </div>
          </Card>

          <Card className="w-full mx-auto bg-muted">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-xl">Font</CardTitle>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 hover:bg-muted-foreground/20 transition-colors"
                onClick={toggleFontExpanded}
              >
                {isFontExpanded ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </Button>
            </CardHeader>

            <div
              className={cn(
                "overflow-hidden transition-all duration-300 ease-in-out",
                isFontExpanded
                  ? "max-h-[500px] opacity-100"
                  : "max-h-0 opacity-0"
              )}
            >
              <CardContent className="space-y-6 pt-1">
                <div className="space-y-2">
                  <Select
                    onValueChange={(value) => setLocalFontFamily(value)}
                    value={localFontFamily}
                  >
                    <SelectTrigger className="w-[180px] bg-black">
                      <SelectValue placeholder="Select a font" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Fonts</SelectLabel>
                        {optionsFont.map((font) => (
                          <SelectItem key={font} value={font}>
                            {font}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </div>
          </Card>
        </div>
      </div>

      <div className="flex justify-between mt-4 p-4">
        <Button onClick={() => setStep(step - 1)}>Back</Button>
        <Button onClick={handleNextStep}>Next step</Button>
      </div>
    </div>
  );
};

export default DesignStep;
