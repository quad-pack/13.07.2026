import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Quadpack Solutions LLP | Packaging Sourcing, Turnkey & Advisory",
  description: "Quadpack Solutions LLP bridges packaging manufacturers & corporate buyers, offering B2B marketing, raw material sourcing, machinery import, and GMP plant setup consulting.",
  keywords: [
    "Packaging Sourcing",
    "B2B Marketing for Packaging",
    "Turnkey Packaging Plant Setup",
    "Pharmaceutical Packaging",
    "Food Packaging Material",
    "Primary Packaging Sourcing",
    "Secondary Packaging",
    "Alu Alu Cold-Form",
    "Blister Foil Sourcing",
    "PVC Films",
    "PVDC Coatings",
    "Packaging Machinery Sourcing",
    "GMP Compliance Advisory",
    "Quadpack Solutions LLP"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
