import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#0B1F3A",
          50: "#E8EDF3",
          100: "#C5D0DE",
          600: "#163A5F",
          700: "#0F2D4A",
          800: "#0B1F3A",
          900: "#061424",
        },
        steel: {
          DEFAULT: "#1E5F8C",
          50: "#E8F2F8",
          100: "#C5D9EA",
          500: "#2A7AB0",
          600: "#1E5F8C",
          700: "#164A6B",
        },
        slate: {
          50: "#F8F9FA",
          100: "#F1F3F5",
          200: "#E9ECEF",
          300: "#DEE2E6",
          400: "#ADB5BD",
          500: "#6C757D",
          600: "#495057",
          700: "#343A40",
          800: "#212529",
        },
      },
      fontFamily: {
        sans: ["var(--font-ibm-plex-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-ibm-plex-serif)", "Georgia", "serif"],
      },
      maxWidth: {
        content: "1200px",
        prose: "720px",
      },
    },
  },
  plugins: [],
};

export default config;
