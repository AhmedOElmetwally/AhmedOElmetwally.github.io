import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ahmedoelmetwally.github.io/"),
  title: "Ahmed Elmetwally | Electrical Engineering Portfolio",
  description: "Ahmed Elmetwally, MEng, is a Field/Office Coordinator at Kiewit’s Ganotec District. Explore 34 projects in electrical design, power systems and renewable energy.",
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    locale: "en_CA",
    title: "Ahmed Elmetwally | Electrical Engineering Portfolio",
    description: "Ahmed Elmetwally, MEng, is a Field/Office Coordinator at Kiewit’s Ganotec District. Explore 34 projects in electrical design, power systems and renewable energy.",
    type: "website",
    images: [
      {
        url: "/linkedin-sharing.png",
        width: 1200,
        height: 630,
        alt: "Ahmed Elmetwally Electrical Engineering Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahmed Elmetwally | Electrical Engineering Portfolio",
    description: "Ahmed Elmetwally, MEng, is a Field/Office Coordinator at Kiewit’s Ganotec District. Explore 34 projects in electrical design, power systems and renewable energy.",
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
    <html lang="en-CA">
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
