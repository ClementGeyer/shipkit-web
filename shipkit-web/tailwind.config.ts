import type { Config } from "tailwindcss";

const config: Config = {
  plugins: [
    require('daisyui'),
  ],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    colors: {
      primary: '#00ADB5',
      secondary: '#222831',
      'grey': '#222831',
      'lightgrey': '#393E46',
      'blue': '#00ADB5',
      'white': '#EEEEEE',
    },
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
};
export default config;
