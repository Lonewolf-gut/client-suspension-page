
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PayForMe | Rental Financing Platform",
  description:
    "PayForMe is a rental financing platform that makes renting easier through flexible rental payment solutions.",
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
