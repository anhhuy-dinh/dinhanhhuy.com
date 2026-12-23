import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Sora } from "next/font/google";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import RevealOnScroll from "@/components/RevealOnScroll";
import "./globals.css";

const sora = Sora({ subsets: ["latin", "latin-ext"], variable: "--font-sora" });

const description =
  "Huy Dinh is a PhD student in Electrical Engineering at the University of Colorado Denver, working on active sensing and embedded AI for remote healthcare and rehabilitation.";

// Shared links should show no photo. Without a picture named here, apps may pick the portrait from the page,
// so this names a tiny logo instead: below Facebook's 200px minimum, so Messenger should leave it out.
const preview = { url: "/images/link-logo.png", width: 96, height: 96, alt: "Huy Dinh logo" };

export const metadata: Metadata = {
  metadataBase: new URL("https://www.dinhanhhuy.com"),
  title: "Huy Dinh",
  description,
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg", apple: "/favicon.svg" },
  openGraph: { type: "website", url: "/", siteName: "Huy Dinh", title: "Huy Dinh", description, images: [preview] },
  twitter: { card: "summary", title: "Huy Dinh", description, images: [preview] },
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
        {/* Visitor counts, shown in the Vercel dashboard under Analytics. No cookies. */}
        <Analytics />
      </body>
    </html>
  );
}
