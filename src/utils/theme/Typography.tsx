import localFont from "next/font/local";

export const bodoni = localFont({
  src: [
    {
      path: "../../assets/fonts/BodoniModa-Variable.ttf",
      weight: "400 900",
      style: "normal",
    },
    {
      path: "../../assets/fonts/BodoniModa-Italic-Variable.ttf",
      weight: "400 900",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--font-bodoni",
  fallback: ["Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
});

export const manrope = localFont({
  src: "../../assets/fonts/Manrope-Variable.ttf",
  weight: "200 800",
  style: "normal",
  display: "swap",
  variable: "--font-manrope",
  fallback: ["Helvetica", "Arial", "sans-serif"],
  adjustFontFallback: "Arial",
});

const typography = {
  fontFamily: manrope.style.fontFamily,
  h1: {
    fontFamily: bodoni.style.fontFamily,
    fontWeight: 500,
    fontSize: "3rem",
    lineHeight: 1.1,
    letterSpacing: "0.02em",
  },
  h2: {
    fontFamily: bodoni.style.fontFamily,
    fontWeight: 500,
    fontSize: "2.25rem",
    lineHeight: 1.15,
    letterSpacing: "0.02em",
  },
  h3: {
    fontFamily: bodoni.style.fontFamily,
    fontWeight: 500,
    fontSize: "1.75rem",
    lineHeight: 1.25,
    letterSpacing: "0.01em",
  },
  h4: {
    fontFamily: bodoni.style.fontFamily,
    fontWeight: 500,
    fontSize: "1.5rem",
    lineHeight: 1.3,
    letterSpacing: "0.01em",
  },
  h5: {
    fontFamily: bodoni.style.fontFamily,
    fontWeight: 500,
    fontSize: "1.25rem",
    lineHeight: 1.35,
  },
  h6: {
    fontFamily: bodoni.style.fontFamily,
    fontWeight: 500,
    fontSize: "1rem",
    lineHeight: 1.4,
  },
  button: {
    fontFamily: manrope.style.fontFamily,
    textTransform: "uppercase" as const,
    fontWeight: 600,
    letterSpacing: "0.22em",
  },
  body1: {
    fontFamily: manrope.style.fontFamily,
    fontSize: "0.875rem",
    fontWeight: 400,
    lineHeight: 1.6,
  },
  body2: {
    fontFamily: manrope.style.fontFamily,
    fontSize: "0.8125rem",
    fontWeight: 300,
    lineHeight: 1.55,
  },
  subtitle1: {
    fontFamily: manrope.style.fontFamily,
    fontSize: "0.875rem",
    fontWeight: 400,
  },
  subtitle2: {
    fontFamily: manrope.style.fontFamily,
    fontSize: "0.8125rem",
    fontWeight: 500,
  },
  overline: {
    fontFamily: manrope.style.fontFamily,
    fontSize: "0.625rem",
    fontWeight: 600,
    lineHeight: 1.4,
    letterSpacing: "0.26em",
    textTransform: "uppercase" as const,
  },
};

export default typography;
