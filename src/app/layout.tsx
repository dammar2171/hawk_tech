import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingContact from "@/components/layout/FloatingContact";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";

export const metadata: Metadata = {
  title: {
    default: "HawkTech | IT Solutions",
    template: "%s | HawkTech",
  },
  description:
    "HawkTech provides web development, mobile app development, graphic design, video editing and digital marketing solutions.",
  applicationName: "HawkTech",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "HawkTech | IT Solutions",
    description:
      "HawkTech provides web development, mobile app development, graphic design, video editing and digital marketing solutions.",
    siteName: "HawkTech",
    images: [{ url: "/favicon.ico", alt: "HawkTech logo" }],
    type: "website",
  },
  twitter: {
    card: "summary",
    images: [{ url: "/favicon.ico", alt: "HawkTech logo" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        <Header />
        {children}
        <Footer />
        <FloatingContact />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
