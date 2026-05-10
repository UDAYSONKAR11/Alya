import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        culture: {
          black: "#05030a",
          ink: "#0a0714",
          violet: "#8b5cf6",
          magenta: "#ff2bd6",
          cyan: "#00e5ff",
          gold: "#ffcf5a"
        }
      },
      fontFamily: {
        sans: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        display: ["var(--font-orbitron)", "system-ui", "sans-serif"]
      },
      boxShadow: {
        neon: "0 0 40px rgba(0, 229, 255, 0.24)",
        magenta: "0 0 48px rgba(255, 43, 214, 0.28)"
      },
      backgroundImage: {
        "radial-stage": "radial-gradient(circle at 50% 20%, rgba(139, 92, 246, 0.25), transparent 32%), radial-gradient(circle at 20% 80%, rgba(0, 229, 255, 0.16), transparent 26%), linear-gradient(135deg, #05030a 0%, #0a0714 55%, #160824 100%)"
      }
    }
  },
  plugins: []
};

export default config;
