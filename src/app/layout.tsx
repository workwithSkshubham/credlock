import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin", "latin-ext"] });
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: { default: "CredLock", template: "%s | CredLock" },
  description:
    "Work with confidence. Get paid with certainty. A prototype freelancing marketplace with milestone-based payments.",
};

export const viewport: Viewport = { themeColor: "#fcfbf8" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}>
      <body className="flex min-h-svh flex-col font-sans">
        <a
          href="#main"
          className="type-small fixed top-3 left-3 z-50 -translate-y-20 rounded-full bg-yellow px-5 py-3 font-semibold focus:translate-y-0"
        >
          Skip to content
        </a>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
