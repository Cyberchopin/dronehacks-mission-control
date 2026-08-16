import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DroneHacks Mission Control",
  description: "Shiyue Wang's preparation OS for Stanford Horizons DroneHacks 2026.",
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
