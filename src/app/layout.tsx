import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AC HI-TECH - Premium HVAC Sales & Service in Bengaluru",
  description: "Affordable and professional AC Installation, Repair, VRV/VRF, Ductable & Cassette AC Sales and Service in Bengaluru.",
  keywords: "AC service, AC repair, HVAC installation, VRV, VRF, Ductable AC, AC Sales, Bengaluru, AC HI-TECH",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
