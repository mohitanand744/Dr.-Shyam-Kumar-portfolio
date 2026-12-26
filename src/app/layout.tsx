import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ConsultationModal from "@/components/ConsultationModal";
import CallbackPopup from "@/components/CallbackPopup";
import MobileActionBar from "@/components/MobileActionBar";
import WhatsAppButton from "@/components/WhatsAppButton";
import StructuredData from "@/components/StructuredData";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import SkipLink from "@/components/SkipLink";
import { LanguageProvider } from "@/context/LanguageContext";
import { ModalProvider } from "@/context/ModalContext";
import { MotionProvider } from "@/components/MotionPrimitives";
import { clinic } from "@/config/clinic";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

/** Search results show about 60 characters of a title and 155 of a description. */
const title = "Physiotherapy Clinic in Sitamarhi | Ortho Neuro Physio";
const shareTitle = `${clinic.name}, Sitamarhi`;
const description =
  "Physiotherapy in Sitamarhi for back, neck & joint pain, sports injuries, stroke rehab and post-surgery recovery. Open daily 8 AM–8 PM. Home visits.";

export const metadata: Metadata = {
  metadataBase: new URL(clinic.siteUrl),
  title: {
    default: title,
    template: `%s | ${clinic.shortName}`,
  },
  description,
  applicationName: clinic.name,
  keywords: [
    "physiotherapist in Sitamarhi",
    "physiotherapy clinic Sitamarhi",
    "physiotherapy near me",
    "Ortho Neuro Physiotherapy Clinic",
    "ortho neuro physiotherapy Sitamarhi",
    "Dr. Shyam Kumar physiotherapist",
    "physiotherapy clinic open on Sunday",
    "physiotherapist near Sadar Hospital Sitamarhi",
    "फिजियोथेरेपी सीतामढ़ी",
    "back pain treatment Sitamarhi",
    "neck pain physiotherapy",
    "knee pain treatment",
    "sports injury physiotherapy",
    "stroke rehabilitation Bihar",
    "paralysis physiotherapy",
    "post-surgery rehabilitation",
    "home physiotherapy Sitamarhi",
  ],
  authors: [{ name: clinic.name }],
  creator: clinic.name,
  publisher: clinic.name,
  category: "health",
  alternates: { canonical: "/" },
  formatDetection: { email: false, address: true, telephone: true },
  openGraph: {
    title: shareTitle,
    description,
    url: "/",
    siteName: clinic.name,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: shareTitle,
    description,
  },
  // Google Search Console: set GOOGLE_SITE_VERIFICATION in Netlify's environment variables to verify the site.
  ...(process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } } : {}),
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: clinic.themeColor,
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased min-h-screen flex flex-col`}>
        <MotionProvider>
          <LanguageProvider>
            <ModalProvider>
              <SkipLink />
              <Navbar />
              <main id="main" tabIndex={-1} className="flex-grow">
                {children}
              </main>
              <Footer />
              <MobileActionBar />
              <WhatsAppButton />
              <ConsultationModal />
              <CallbackPopup />
            </ModalProvider>
          </LanguageProvider>
        </MotionProvider>
        <StructuredData />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
