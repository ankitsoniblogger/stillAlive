import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "I Am Alive — Living Safely. Every Single Day.",
  description:
    "A safety check-in app for people living alone. Check in daily to let your trusted contacts know you're okay — if you miss a check-in, the app automatically alerts your emergency circle.",
  openGraph: {
    title: "I Am Alive — Living Safely. Every Single Day.",
    description:
      "Daily safety check-in app with automatic escalation for people living alone.",
    images: ["/banner.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
