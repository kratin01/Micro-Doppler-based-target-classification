/** @type {import('tailwindcss').Config} */

import flattenColorPaletteImport from "tailwindcss/lib/util/flattenColorPalette";

// Normalize for both Tailwind v3 (default export on .default)
// and v4 (direct function export)
const flattenColorPalette =
  typeof flattenColorPaletteImport === "function"
    ? flattenColorPaletteImport
    : flattenColorPaletteImport.default;

function addVariablesForColors({ addBase, theme }) {
  const allColors = flattenColorPalette(theme("colors"));
  const newVars = Object.fromEntries(
    Object.entries(allColors).map(([key, val]) => [`--${key}`, val])
  );

  addBase({
    ":root": newVars,
  });
}

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      boxShadow: {
        input:
          "0px 2px 3px -1px rgba(0,0,0,0.1), 0px 1px 0px 0px rgba(25,28,33,0.02), 0px 0px 0px 1px rgba(25,28,33,0.08)",
        custom:
          "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.05)",
      },
      colors: {
        primary: "#1DA1F2",
        secondary: "#14171A",
      },
      spacing: {
        128: "32rem",
        144: "36rem",
      },
    },
  },
  plugins: [addVariablesForColors],
};
