import type { Metadata, Viewport } from "next";
import { Alex_Brush, Archivo, Playfair_Display, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Cursor } from "@/components/ui/Cursor";

const archivo = Archivo({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  style: ["normal", "italic"],
});
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const signature = Alex_Brush({ subsets: ["latin"], weight: "400", variable: "--font-signature", display: "swap" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { color: "#ffffff" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://galla-jagadeesh-portfolio.vercel.app"),
  title: { default: "Galla Jagadeesh — Full-Stack & AI Systems Engineer", template: "%s — Galla Jagadeesh" },
  description:
    "Portfolio of Galla Jagadeesh, focused on AI engineering, full-stack development, intelligent automation, and learning n8n workflow development.",
  keywords: ["Galla Jagadeesh", "Full-Stack Engineer", "AI Systems Engineer", "Next.js", "Python", "Flask", "n8n"],
  authors: [{ name: "Galla Jagadeesh" }],
  creator: "Galla Jagadeesh",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "Galla Jagadeesh — Full-Stack & AI Systems Engineer",
    description: "Production web platforms, agentic workflows, and practical AI systems.",
    siteName: "Galla Jagadeesh Portfolio",
    images: [{ url: "/images/profile.png", width: 1154, height: 1124, alt: "Galla Jagadeesh" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Galla Jagadeesh — Full-Stack & AI Systems Engineer",
    description: "Production web platforms, agentic workflows, and practical AI systems.",
    images: ["/images/profile.png"],
  },
  robots: { index: true, follow: true },
};

const themeScript = `
  try {
    const stored = localStorage.getItem('gj-theme');
    const dark = stored === 'dark';
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  } catch (_) {}
  try {
    const replay = new URLSearchParams(location.search).has('replay-intro');
    let seen = false;
    try { seen = sessionStorage.getItem('gj-full-welcome') === '1'; } catch (_) {}
    if (location.pathname === '/' && !location.hash && !matchMedia('(prefers-reduced-motion: reduce)').matches && (${process.env.NODE_ENV === 'development'} || replay || !seen)) {
      document.documentElement.dataset.welcome = 'pending';
      setTimeout(() => {
        if (document.documentElement.dataset.welcome === 'pending') delete document.documentElement.dataset.welcome;
      }, 5000);
    }
  } catch (_) {}
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${archivo.variable} ${playfair.variable} ${mono.variable} ${signature.variable}`}>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-copy focus:px-4 focus:py-3 focus:text-page">
          Skip to content
        </a>
        <Cursor />
        <div id="main-content">{children}</div>
      </body>
    </html>
  );
}
