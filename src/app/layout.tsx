import type { Metadata } from "next";
import { Playfair_Display, Raleway } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "QAMAR PICTURES — AI Cinema",
  description:
    "Qamar Pictures is an AI cinema production studio crafting cinematic experiences at the intersection of artificial intelligence and storytelling.",
  openGraph: {
    title: "QAMAR PICTURES — AI Cinema",
    description:
      "AI cinema production studio crafting cinematic experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${raleway.variable}`}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
