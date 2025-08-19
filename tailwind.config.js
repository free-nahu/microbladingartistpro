/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: ["app/**/*.{ts,tsx}", "components/**/*.{ts,tsx}", "*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "#B68627",
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#CBB469",
          foreground: "#FFFFFF",
        },
        accent: {
          DEFAULT: "#BEA539",
          foreground: "#FFFFFF",
        },
        muted: {
          DEFAULT: "#E0E0A5",
          foreground: "#000000",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Lato", "sans-serif"],
        serif: ["var(--font-serif)", "Playfair Display", "serif"],
      },
    },
  },
}
