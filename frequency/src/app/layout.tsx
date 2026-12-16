import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Frequency",
  description: "Meet someone. Scan. See your frequency.",
  appleWebApp: { capable: true, title: "Frequency", statusBarStyle: "black-translucent" },
};
export const viewport: Viewport = { themeColor: "#0b0a12", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
