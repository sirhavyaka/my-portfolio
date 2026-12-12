import { Geist, Geist_Mono, Newsreader } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import MotionProvider from "./components/MotionProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata = {
  title: "Chyavan P. Sharma — Software Engineer & Cloud Test Intern",
  description:
    "Portfolio of Chyavan P. Sharma: B.Tech AI & ML student at UVCE and Cloud Test Intern at Aviatrix. Building multi-cloud test automation, agentic AI workflows, and full-stack web applications.",
  keywords: [
    "Chyavan P. Sharma",
    "Chyavan Sharma",
    "Software Developer",
    "Cloud Test Intern",
    "Aviatrix",
    "UVCE",
    "Next.js",
    "FastAPI",
    "Terraform",
    "Pytest",
    "MCP",
  ],
  openGraph: {
    title: "Chyavan P. Sharma — Developer Portfolio",
    description:
      "Multi-cloud test automation, agentic AI workflows, and full-stack web engineering.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-pt-20">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} relative min-h-screen flex flex-col bg-[#0d0c0b] text-[#f4f1ea] antialiased`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-grain"
        />
        <MotionProvider>
          <div className="relative z-10 flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
