import type { Metadata } from "next";
import { Oswald, Manrope } from "next/font/google";
import "./globals.css";

const oswald = Oswald({ 
  subsets: ["latin"],
  variable: '--font-oswald',
  display: 'swap',
});

const manrope = Manrope({ 
  subsets: ["latin"],
  variable: '--font-oswald', // Re-using variable name for simplicity in tailwind config if needed, but defining properly below
});

// Correct variable assignment
const manropeFont = Manrope({
  subsets: ["latin"],
  variable: '--font-manrope',
  display: 'swap',
});


export const metadata: Metadata = {
  title: "DJV Plumbing | Cape Town's Precision Plumbers",
  description: "Licensed, fast, and reliable plumbing experts in Cape Town. 24/7 Emergency service, geyser installations, leak detection, and renovations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${oswald.variable} ${manropeFont.variable} font-manrope bg-navy-800 text-slate-200 antialiased selection:bg-cyan selection:text-navy-900`}>
        {children}
      </body>
    </html>
  );
}
