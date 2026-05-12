import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)"],
      },
      colors: {
        surface: {
          DEFAULT: "#0c0c0f",
          raised: "#12121a",
          overlay: "#18181f",
        },
        accent: {
          DEFAULT: "#2dd4bf",
          muted: "#115e59",
        },
      },
      backgroundImage: {
        "grid-fade":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(45, 212, 191, 0.12), transparent)",
      },
    },
  },
  plugins: [],
};

export default config;
