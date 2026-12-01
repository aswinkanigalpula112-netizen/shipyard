import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: {
    default: "ShipYard",
    template: "%s | ShipYard",
  },
  description: "Purposeful essentials for time spent outside. Discover the ShipYard field collection.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className={`${geist.className} ${geist.variable}`}>{children}</body>
    </html>
  );
}
