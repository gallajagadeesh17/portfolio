import type { Metadata } from "next";
import { Inter, Playfair_Display, JetBrains_Mono, Alex_Brush } from "next/font/google";
import "./globals.css";
import { Cursor } from "@/components/ui/Cursor";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { ScrollProgress } from "@/components/ui/ScrollProgress";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const alexBrush = Alex_Brush({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-signature",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gallajagadeesh.vercel.app"),
  title: "Galla Jagadeesh — Full-Stack & AI Systems Developer",
  description:
    "Galla Jagadeesh is a B.Tech Computer Engineering (AI) student and Technical Department Head & Lead Full-Stack Developer building Next.js/Flask platforms, LLM workflows, and n8n automations.",
  keywords: [
    "Galla Jagadeesh",
    "AI & Automation Developer",
    "Full-Stack Developer",
    "B.Tech Computer Engineering Artificial Intelligence",
    "Next.js",
    "Python",
    "Flask",
    "n8n",
    "Google Gemini",
  ],
  authors: [{ name: "Galla Jagadeesh" }],
  creator: "Galla Jagadeesh",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://gallajagadeesh.vercel.app",
    title: "Galla Jagadeesh — Full-Stack & AI Systems Developer",
    description:
      "Building production full-stack platforms, AI applications, and automated LLM workflows using Next.js, Python, Flask, n8n, and Google Gemini.",
    siteName: "Galla Jagadeesh Portfolio",
    images: [
      {
        url: "/images/profile.png",
        width: 800,
        height: 800,
        alt: "Galla Jagadeesh — Full-Stack & AI Systems Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Galla Jagadeesh — Full-Stack & AI Systems Developer",
    description:
      "Building production full-stack platforms, AI applications, and automated workflows.",
    images: ["/images/profile.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${playfair.variable} ${jetbrainsMono.variable} ${alexBrush.variable}`}
    >
      <body className="relative bg-background text-primary antialiased selection:bg-accent/25 selection:text-primary bg-grid-texture min-h-screen flex flex-col font-sans">
        <ScrollProgress />
        <SmoothScroll />
        <Cursor />
        <div className="relative z-10 flex-1">{children}</div>
      </body>
    </html>
  );
}
