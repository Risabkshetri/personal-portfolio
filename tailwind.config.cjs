/** @type {import('tailwindcss').Config} */
// Editorial monochrome palette: warm off-white paper, near-black ink, hairline
// rules. "accent" is ink on purpose: emphasis comes from type, not colour.
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
    "./content/**/*.mdx",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-geist)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-instrument)", "ui-serif", "Georgia", "serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        primary: "#f2f2f0",
        paper: "#e5e5e2",
        line: "#d8d8d5",
        "line-strong": "#b9b9b5",
        secondary: "#6f6f6b",
        tertiary: "#e5e5e2",
        graphite: "#202020",
        "black-100": "#171717",
        "black-200": "#000000",
        "white-100": "#f2f2f0",
        accent: "#171717",
        "accent-dark": "#000000",
      },
      screens: {
        xs: "450px",
      },
      maxWidth: {
        prose: "42rem",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.76, 0, 0.24, 1)",
        "editorial-out": "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
