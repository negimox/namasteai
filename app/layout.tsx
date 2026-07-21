import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NamasteAI Home Designer",
  description: "Generate conceptual floor plans and 3D house previews from text prompts.",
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
