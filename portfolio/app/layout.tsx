import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import { SITE_URL } from "./data/site";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Giannis Katsanakis | AI Data Platform Engineer & Technical Lead",
  description:
    "AI Data Platform Engineer and Technical Lead at Accenture, building governed generative AI platforms on AWS with Amazon Bedrock, RAG, agentic systems and Terraform.",
  keywords: [
    "Giannis Katsanakis",
    "Ioannis Katsanakis",
    "AI data platform engineer",
    "AI platform architect",
    "technical lead",
    "generative AI",
    "Amazon Bedrock",
    "Bedrock AgentCore",
    "Bedrock Knowledge Bases",
    "RAG",
    "agentic AI",
    "LLM platform",
    "data platform",
    "AWS",
    "Terraform",
    "platform engineering",
    "Java",
    "Spring Boot",
    "Accenture",
    "Spain",
  ],
  authors: [{ name: "Giannis Katsanakis" }],
  creator: "Giannis Katsanakis",
  publisher: "Giannis Katsanakis",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "Giannis Katsanakis Portfolio",
    title: "Giannis Katsanakis | AI Data Platform Engineer & Technical Lead",
    description:
      "AI Data Platform Engineer and Technical Lead at Accenture, building governed generative AI platforms on AWS with Amazon Bedrock, RAG, agentic systems and Terraform.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Giannis Katsanakis | AI Data Platform Engineer & Technical Lead",
    description:
      "AI Data Platform Engineer and Technical Lead at Accenture, building governed generative AI platforms on AWS with Amazon Bedrock, RAG, agentic systems and Terraform.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body className={`${inter.className} flex flex-col`}>
        <Navbar />
        <main className="flex-grow pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
