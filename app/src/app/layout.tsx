import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "S & Co. | Chartered Accountants & Tax Advisory",
  description: "Expert Chartered Accountancy services including Taxation, Audit & Assurance, Business Registration, and Financial Advisory. Trusted partner in financial excellence since 2005.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-charcoal-950 text-charcoal-100 font-sans">
        {children}
      </body>
    </html>
  );
}
