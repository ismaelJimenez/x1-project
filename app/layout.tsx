import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Magnific | The AI Creative Platform",
  description:
    "Every AI model for video, image, and audio. Intelligent workflows for professional control and collaboration. On-brand production at any scale.",
  openGraph: {
    title: "Magnific | The AI Creative Platform",
    description:
      "Every AI model for video, image, and audio. Intelligent workflows for professional control and collaboration.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
