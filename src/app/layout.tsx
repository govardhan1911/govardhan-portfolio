import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { siteConfig } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#030712",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.fullName} | ${siteConfig.roleTitle}`,
    template: `%s | ${siteConfig.brand}`,
  },
  description:
    "Portfolio of Govardhan Ashok Jadhav — Computer Engineering graduate and Full-Stack Java Developer skilled in Java, Spring Boot, React.js, MySQL, and REST APIs.",
  keywords: [
    "Govardhan Jadhav",
    "Govardhan Ashok Jadhav",
    "Full Stack Java Developer",
    "Spring Boot Developer",
    "React.js Developer",
    "Software Engineer Portfolio",
    "Computer Engineering Graduate",
    "ReserveAero",
    "Sanskriti Bharat",
  ],
  authors: [{ name: siteConfig.fullName }],
  creator: siteConfig.fullName,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.siteUrl,
    title: `${siteConfig.fullName} | ${siteConfig.roleTitle}`,
    description:
      "Full-Stack Java Developer specializing in Spring Boot, React.js, MySQL, and REST API development. Explore ReserveAero, Android digital wellbeing, and Sanskriti Bharat.",
    siteName: siteConfig.brand,
    images: [
      {
        url: "/images/reserve-aero.png",
        width: 1900,
        height: 912,
        alt: "ReserveAero Full-Stack Airline Reservation System by Govardhan Jadhav",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.fullName} | ${siteConfig.roleTitle}`,
    description:
      "Computer Engineering graduate building scalable backend systems and responsive full-stack applications.",
    images: ["/images/reserve-aero.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#030712] text-slate-50 antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-cyan-500 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
        >
          Skip to main content
        </a>
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
