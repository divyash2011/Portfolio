import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";

const siteUrl = "https://divyash.dev"; // placeholder canonical domain

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Divyash H | Backend Developer & Computer Science Engineering Student",
  description:
    "Computer Science Engineering student specializing in Java, backend development, databases, and software engineering. Explore projects, skills, internship experience, and contact information.",
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Divyash H | Backend Developer & Computer Science Engineering Student",
    description:
      "Computer Science Engineering student specializing in Java, backend development, databases, and software engineering. Explore projects, skills, internship experience, and contact information.",
    url: siteUrl,
    siteName: "Divyash H — Portfolio",
    type: "website",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Divyash H — Backend Developer & Computer Science Engineering Student",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Divyash H | Backend Developer & Computer Science Engineering Student",
    description:
      "Computer Science Engineering student specializing in Java, backend development, databases, and software engineering.",
    images: ["/og-image.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body className="min-h-full flex flex-col bg-bg-primary text-text-primary antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
