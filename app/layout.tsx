import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { NoiseOverlay } from "@/components/noise-overlay";
import { CustomCursor } from "@/components/custom-cursor";
import { LenisProvider } from "@/components/lenis-provider";
import { Analytics } from '@vercel/analytics/next';

// Harmond - Display font (fallback: Playfair Display)
const harmond = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-harmond",
  display: "swap",
  preload: true,
});

// Nohemi - Body font (fallback: Inter)
const nohemi = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-nohemi",
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: "The Token Technology Group | Expertise Génie Civil, Architecture & Télécoms",
description:
  "Firme congolaise spécialisée en études de génie civil, conception architecturale et solutions de télécommunications. Plus de 5 ans d'expertise au service des infrastructures durables en RDC.",
keywords: [
  "The Token Technology Group",
  "ToTech SARL",
  "Génie Civil RDC",
  "Architecture Kinshasa",
  "Entreprise de construction Congo",
  "Études de structures",
  "Infrastructure Télécoms",
  "Modélisation ArchiCAD SketchUp",
  "Suivi de chantier",
  "Urbanisme durable",
  "Fourniture et services BTP",
  "Ingénierie de construction",
],
authors: [{ name: "The Token Technology Group" }],
openGraph: {
  title: "The Token Technology Group SARL - Ingénierie & Services",
  description:
    "De l'étude technique à la réalisation, nous accompagnons vos projets d'infrastructure avec rigueur et innovation.",
  type: "website",
},
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${harmond.variable} ${nohemi.variable} dark`}
      suppressHydrationWarning
    >
      <body className="bg-black text-white font-nohemi antialiased overflow-x-hidden">
        <LenisProvider>
          {/* Noise overlay - Film grain effect */}
          <NoiseOverlay />
          
          {/* Custom cursor - Desktop only */}
          <CustomCursor />
          
          {/* Main content */}
	
          <main>{children}</main>
        </LenisProvider>
		 <Analytics />
      </body>
    </html>
  );
}
