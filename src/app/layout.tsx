import type { Metadata } from "next";
import { Comic_Neue } from "next/font/google";
import "./globals.css";

const comic = Comic_Neue({
  variable: "--font-comic",
  weight: ["400", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Peter Shi",
    template: "%s | Peter Shi",
  },
  description: "In this town, everything is about me. Click the items on my desk to learn more.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${comic.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
