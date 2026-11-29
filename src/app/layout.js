import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/layout/CustomCursor";
import JsonLd from "@/components/seo/JsonLd";

const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "NEYKO",
  url: "https://neyko.com",
  description:
    "One connected growth partner combining strategy, creative, media, technology and measurement.",
  sameAs: [],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Business Enquiry",
    url: "https://neyko.com/contact",
  },
};

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "NEYKO — A.I. Tech. Growth. Everything.",
    template: "%s // NEYKO",
  },
  description:
    "One connected growth partner combining strategy, creative, media, technology and measurement to make brands impossible to ignore.",
  metadataBase: new URL("https://neyko.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "NEYKO — A.I. Tech. Growth. Everything.",
    description:
      "Strategy, creative, media, technology and measurement combined into one joined-up growth partner.",
    url: "https://neyko.com",
    siteName: "NEYKO",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NEYKO — A.I. Tech. Growth. Everything.",
    description:
      "One connected growth partner combining strategy, creative, media, technology and measurement.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="bg-bg-light text-text-primary font-sans min-h-full flex flex-col selection:bg-accent-secondary selection:text-white">
        {/* Skip to Main Content Link for Keyboard and Assistive Technology */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[99999] focus:px-5 focus:py-2.5 focus:bg-[#10111A] focus:text-white focus:font-display focus:text-xs focus:font-bold focus:uppercase focus:tracking-wider focus:rounded-full focus:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#6B7BFF]"
        >
          Skip to main content
        </a>

        {/* Organization structured data — present on every page */}
        <JsonLd data={ORGANIZATION_SCHEMA} />

        {/* Custom cursor follow element */}
        <CustomCursor />

        {/* Sticky Global Navigation */}
        <Navbar />

        {/* Page Main Content Area */}
        <main id="main-content" tabIndex={-1} className="flex-grow pt-16 sm:pt-20 md:pt-22 focus:outline-none">
          {children}
        </main>

        {/* Shared Global Footer */}
        <Footer />
      </body>
    </html>
  );
}
