import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ahmedoelmetwally.github.io/"),
  title: "Ahmed ElMetwally | Electrical Engineering Portfolio",
  description:
    "Electrical engineering portfolio featuring power systems, electrical design, energy analysis, renewable energy, EV battery projects, project coordination and professional technical experience.",
  openGraph: {
    title: "Ahmed ElMetwally | Electrical Engineering Portfolio",
    description:
      "Power systems, electrical design, renewable energy, EV batteries and project coordination supported by documented engineering work and measurable professional results.",
    type: "website",
    images: [
      {
        url: "/linkedin-sharing.png",
        width: 1200,
        height: 630,
        alt: "Ahmed ElMetwally Electrical Engineering Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahmed ElMetwally | Electrical Engineering Portfolio",
    description: "Power systems, electrical design, energy, EV batteries and project coordination.",
    images: ["/linkedin-sharing.png"],
  },
  icons: {
    icon: [{ url: "/favicon.png", type: "image/png", sizes: "512x512" }],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1D3245",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
