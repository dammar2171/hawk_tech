import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingContact from "@/components/layout/FloatingContact";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import { ThemeProvider } from "@/components/layout/ThemeProvider";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://hawktech.com",
  ),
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

const themeInitScript = `
(() => {
  try {
    const stored = localStorage.getItem("hawktech-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const dark = stored ? stored === "dark" : prefersDark;
    document.documentElement.classList.toggle("dark", dark);
  } catch {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider>
          <Header />
          {children}
          <Footer />
          <FloatingContact />
          <FloatingWhatsApp />
        </ThemeProvider>
      </body>
    </html>
  );
}
