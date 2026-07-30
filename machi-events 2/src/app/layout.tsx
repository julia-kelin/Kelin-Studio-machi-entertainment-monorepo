import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { AppProvider } from "@/lib/state/AppProvider";
import { DemoBar } from "@/components/layout/DemoBar";
import "./globals.css";

/* ----------------------------------------------------------------------------
   All three typefaces are bundled with the repo and loaded via next/font/local.
   Nothing is fetched from fonts.googleapis.com at install, build or run time,
   so `npm run dev` works fully offline and behind networks that cannot reach
   Google. The Inter and JetBrains Mono files are the upstream *variable* woff2
   builds (latin + latin-ext subsets), so one file per family covers every
   weight the design system uses.
   -------------------------------------------------------------------------- */

/** AstraSans substitute. Variable, 100–900. */
const inter = localFont({
  src: [
    { path: "../../public/fonts/Inter-latin.woff2", style: "normal" },
    { path: "../../public/fonts/Inter-latin-ext.woff2", style: "normal" },
  ],
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"],
});

/** AstraMono substitute. Variable, 100–800. */
const jetbrains = localFont({
  src: [
    { path: "../../public/fonts/JetBrainsMono-latin.woff2", style: "normal" },
    { path: "../../public/fonts/JetBrainsMono-latin-ext.woff2", style: "normal" },
  ],
  weight: "100 800",
  display: "swap",
  variable: "--font-jetbrains",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
});

/** AstraDisplay substitute shipped with the design system itself. */
const abacaxi = localFont({
  src: "../../public/fonts/Abacaxi_Latin_VF.otf",
  weight: "100 900",
  display: "swap",
  variable: "--font-abacaxi",
});

export const metadata: Metadata = {
  title: {
    default: "Machi — Live events in Singapore",
    template: "%s · Machi",
  },
  description:
    "Concerts, theatre, comedy and family shows across Singapore and the region — booked direct from the people who put them on.",
  applicationName: "Machi",
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Pinch-zoom stays available: capping it would fail WCAG 1.4.4.
  maximumScale: 5,
  themeColor: "#0a0b0d",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-SG"
      className={`${inter.variable} ${jetbrains.variable} ${abacaxi.variable}`}
    >
      <body>
        <AppProvider>
          <DemoBar />
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
