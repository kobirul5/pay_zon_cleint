import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Payzon — Money, made more human",
  description:
    "A secure digital wallet for everyday payments. Send money, pay bills and manage it all in one place with Payzon.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth [scroll-padding-top:85px]">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          rel="preconnect"
          href="https://cdn.fontshare.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://api.fontshare.com/v2/css?f[]=gambarino@400&display=swap"
          rel="stylesheet"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-white text-[#2b1810] antialiased [font-family:'Plus_Jakarta_Sans',Arial,sans-serif] selection:bg-[#672306] selection:text-[#fdf2ea]">
        {children}
      </body>
    </html>
  );
}
