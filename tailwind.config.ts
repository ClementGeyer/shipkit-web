import type { Config } from "tailwindcss";
import { spacing, fontSize, colors } from "./token";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: "#00ADB5",
        secondary: "#222831",
        grey: "#222831",
        lightgrey: "#393E46",
        blue: "#00ADB5",
        white: "#EEEEEE",
      },
      spacing: {
        section: spacing.section,
        element: spacing.element,
        cta: spacing.cta,
      },
      fontSize: {
        body: fontSize.body,
        heading: fontSize.heading,
      },
    },
  },
  plugins: [require("daisyui")],
};
export default config;
