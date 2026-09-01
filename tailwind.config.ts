import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        shankara: {
          dark: "#26014e",
          card: "#34046d",
          accent: "#00bcd4",
          purple: "#2B005E",
          purpleLight: "#b794f6",
          gradientFrom: "#2e0161",
          gradientVia: "#24004d",
          gradientTo: "#15002e",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta-sans)", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
