import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NovaLearn – Project-Based Learning for Future-Ready Students",
  description:
    "NovaLearn empowers schools and families with cohort-based, mentor-led learning journeys that build STEM, creativity, and leadership skills.",
  openGraph: {
    title: "NovaLearn – Project-Based Learning for Future-Ready Students",
    description:
      "Cohort-based, mentor-led learning experiences that help learners build real-world portfolios and future-ready skills.",
    url: "https://agentic-27258b5d.vercel.app",
    siteName: "NovaLearn",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NovaLearn – Project-Based Learning for Future-Ready Students",
    description:
      "Unlock deeper learning with project-based pathways, live mentors, and adaptive guidance.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
