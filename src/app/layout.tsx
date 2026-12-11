import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Rajdhani, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "COMMANDER OS // Futuristic Spaceship Portfolio & Resume",
  description: "Explore the universe of my work. An interactive, cinematic 3D spaceship cockpit portfolio, resume, radar skills analyzer, and flight archives.",
  keywords: ["Portfolio", "Resume", "Three.js", "React Three Fiber", "Next.js", "Creative Developer", "Full Stack Engineer"],
  authors: [{ name: "Commander Harsh" }],
  openGraph: {
    title: "COMMANDER OS — Cinematic 3D Spaceship Resume Experience",
    description: "An immersive 3D spaceship cockpit portfolio and resume experience built with React Three Fiber, Next.js, and WebGL.",
    url: "https://commander-os.space",
    siteName: "COMMANDER OS",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "COMMANDER OS // 3D Spaceship Resume",
    description: "Step into the commander bridge. Fully interactive 3D flight systems portfolio.",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#030712",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${rajdhani.variable} ${jetbrainsMono.variable} dark bg-[#030712] text-[#E8F4FF]`}
    >
      <body className="min-h-screen w-full bg-[#030712] text-[#E8F4FF] overflow-x-hidden antialiased selection:bg-[#35E0F2]/30 selection:text-[#35E0F2]">
        {children}
      </body>
    </html>
  );
}
