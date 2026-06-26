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
        belitsoft: {
          green: {
            DEFAULT: "#73B035",
            50: "#F4FAEB",
            100: "#E8F5D6",
            500: "#73B035",
            600: "#5F9329",
            700: "#4A7420",
          },
          red: {
            DEFAULT: "#EB1923",
            50: "#FEF2F2",
            100: "#FDE8E9",
            500: "#EB1923",
            600: "#C9141D",
            700: "#A61017",
          },
          primary: {
            DEFAULT: "#73B035",
            50: "#F4FAEB",
            100: "#E8F5D6",
            500: "#73B035",
            600: "#5F9329",
            700: "#4A7420",
          },
          dark: {
            DEFAULT: "#2B2B2B",
            700: "#3D3D3D",
            800: "#2B2B2B",
            900: "#1A1A1A",
          },
          slate: {
            DEFAULT: "#546571",
            50: "#EEF1F3",
            100: "#D5DCE1",
            700: "#3D4A54",
            800: "#2E3840",
          },
          gray: {
            50: "#FAFAFA",
            100: "#F5F5F5",
            200: "#EEEEEE",
            300: "#E0E0E0",
            400: "#9E9E9E",
            500: "#757575",
            600: "#616161",
            700: "#424242",
            text: "#333333",
          },
        },
      },
      fontFamily: {
        sans: ["var(--font-ibm-plex-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-ibm-plex-serif)", "Georgia", "serif"],
        belitsoft: ["var(--font-open-sans)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        content: "1200px",
        prose: "720px",
      },
      boxShadow: {
        belitsoft: "0 4px 20px rgba(0,0,0,0.08)",
        "belitsoft-lg": "0 8px 30px rgba(0,0,0,0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
