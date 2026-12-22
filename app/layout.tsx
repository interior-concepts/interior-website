import type React from "react"
import type { Metadata } from "next"
import { Montserrat, Lato, Cormorant_Garamond, Noto_Sans_Bengali } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import WhatsAppButton from "@/components/whatsAppButton"
import { LocalBusinessJsonLd, ServiceJsonLd } from "@/components/seo/json-ld"
import { siteUrl } from "@/lib/site"

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap",
})

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  variable: "--font-lato",
  display: "swap",
})

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["italic", "normal"],
  variable: "--font-cormorant",
  display: "swap",
})

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-bengali",
  display: "swap",
})

const siteName = "Interior Concepts Studio"
const defaultTitle = "Interior Concepts Studio | Home Interior Design in Bangladesh"
const defaultDescription =
  "Interior Concepts Studio provides home and office interior design in Bangladesh. Get transparent planning, design, and execution for apartments, houses, and commercial spaces."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${siteName}`,
  },
  alternates: {
    canonical: "/",
  },
  description: defaultDescription,
  applicationName: siteName,
  keywords: [
    "Interior Concepts Studio",
    "Interior Concepts Studio",
    "home interior design in bangladesh",
    "interior design in bangladesh",
    "interior design bangladesh",
    "dhaka interior design",
    "house interior design",
    "apartment interior design",
    "office interior design bangladesh",
    "বাসা ইন্টেরিয়রের খরচ কত",
    "বাসা ইন্টেরিয়র করতে সর্বনিম্ন কত টাকা লাগবে",
    "বাসা ইন্টেরিয়র বা অন্দরসজ্জা",
    "অফিস ইন্টেরিয়র করতে কত টাকা লাগবে",
    "বাংলাদেশে ইন্টেরিয়র ডিজাইন",
    "ঢাকায় ইন্টেরিয়র ডিজাইন",
  ],
  category: "Interior Design",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_BD",
    alternateLocale: ["bn_BD"],
    siteName,
    title: defaultTitle,
    description: defaultDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
  },
  generator: "v0.app",
  icons: {
    icon: [
      { url: "/LogoAndIcon/ICS Icon.png", type: "image/png" },
    ],
    shortcut: "/LogoAndIcon/ICS Icon.png",
    apple: "/LogoAndIcon/ICS Icon.png",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${montserrat.variable} ${lato.variable} ${cormorant.variable} ${notoSansBengali.variable}`}>
      <body className="font-sans antialiased" suppressHydrationWarning={true}>
        <Header />
        <LocalBusinessJsonLd />
        <ServiceJsonLd />
        {children}
        <WhatsAppButton />
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
