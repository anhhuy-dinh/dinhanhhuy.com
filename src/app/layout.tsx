import type { Metadata } from "next";
import { Sora } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import RevealOnScroll from "@/components/RevealOnScroll";
import "./globals.css";

const sora = Sora({ subsets: ["latin", "latin-ext"], variable: "--font-sora" });

const description =
  "Huy Dinh is a PhD student in Electrical Engineering at the University of Colorado Denver, working on active sensing and embedded AI for remote healthcare and rehabilitation.";

// Card shown when the link is shared in Messenger, LinkedIn, iMessage and similar apps.
// After changing the picture, give it a new file name: apps keep the old one for a long time.
const preview = { url: "/images/link-preview.jpg", width: 1200, height: 630, alt: "Portrait of Huy Dinh, PhD student in Electrical Engineering" };

export const metadata: Metadata = {
  metadataBase: new URL("https://www.dinhanhhuy.com"),
  title: "Huy Dinh",
  description,
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg", apple: "/favicon.svg" },
  openGraph: { type: "website", url: "/", siteName: "Huy Dinh", title: "Huy Dinh", description, images: [preview] },
  twitter: { card: "summary_large_image", title: "Huy Dinh", description, images: [preview] },
};

// Light by default; dark only if the visitor chose it with the theme button.
// Runs before first paint so the page never flashes the wrong theme.
const themeScript = `(()=>{let t;try{t=localStorage.getItem("theme")}catch(e){}document.documentElement.dataset.theme=t==="dark"?"dark":"light"})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sora.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
        <RevealOnScroll />
      </body>
    </html>
  );
}
