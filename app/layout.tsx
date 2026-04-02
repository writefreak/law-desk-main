import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LawDesk — Legal Tools for the Modern Practitioner",
  description: "A private suite of document tools built for legal professionals.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
