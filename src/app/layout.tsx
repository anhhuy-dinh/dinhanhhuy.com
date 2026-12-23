import type { Metadata } from "next";
import { Sora } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import RevealOnScroll from "@/components/RevealOnScroll";
import "./globals.css";

const sora = Sora({ subsets: ["latin", "latin-ext"], variable: "--font-sora" });

export const metadata: Metadata = {
  title: "Huy Dinh | Active sensing and embedded AI",
  description:
    "Huy Dinh is a PhD student in Electrical Engineering at the University of Colorado Denver, working on active sensing and embedded AI for remote healthcare and rehabilitation.",
  icons: { icon: "/logo.svg", shortcut: "/logo.svg", apple: "/logo.svg" },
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
