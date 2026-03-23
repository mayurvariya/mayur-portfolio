import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "./components/Navbar";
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
  title: "Mayur - Full Stack Developer | Web Design",
  description:
    "Mayur's portfolio - Full Stack Developer specializing in custom web applications, PHP, MySQL, and responsive web design. Building beautiful, high-performing websites.",
  keywords: [
    "Full Stack Developer",
    "Web Development",
    "PHP",
    "MySQL",
    "Web Design",
    "Custom Themes",
    "Web Development",
    "Portfolio",
  ],
  authors: [{ name: "Mayur" }],
  openGraph: {
    title: "Mayur - Full Stack Developer",
    description:
      "Mayur's portfolio - Full Stack Developer specializing in custom web applications, PHP, MySQL, and responsive web design.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-black text-white">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
