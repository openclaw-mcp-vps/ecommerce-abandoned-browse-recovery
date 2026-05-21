import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BrowseBack – Recover Abandoned Browse Sessions",
  description: "Tracks product page visits, identifies interested but non-converting visitors, and sends targeted recovery emails to win back lost revenue."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="f08e2240-598f-431a-9425-ce82f403f606"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
