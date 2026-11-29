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

export const metadata = {
  metadataBase: new URL("https://zaid2694.github.io"),
  title: "Zaid Saleem | AI Prompt Engineer & Full-Stack AI Developer",
  description:
    "Portfolio of Zaid Saleem, an AI Prompt Engineer and Full-Stack AI Developer building RAG chatbots, AI agents, LLM applications, and document automation solutions.",
  openGraph: {
    title: "Zaid Saleem | AI Prompt Engineer & Full-Stack AI Developer",
    description:
      "Explore Zaid's AI agents, RAG applications, document automation, and full-stack development projects.",
    url: "/",
    siteName: "Zaid Saleem Portfolio",
    images: ["/zaid-saleem.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zaid Saleem | AI Prompt Engineer & Full-Stack AI Developer",
    description:
      "AI agents, RAG systems, LLM applications, and document automation projects.",
    images: ["/zaid-saleem.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
