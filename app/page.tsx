import type { Metadata } from "next"
import { HomeHeroSection } from "@/components/home/home-hero-section"
import { InspiredSection } from "@/components/home/inspired-section"
import { ProcessSection } from "@/components/home/process-section"
import { TrustFiguresSection } from "@/components/home/trust-figure-section"
import { ServicesSection } from "@/components/home/services-section"
import { AppointmentSection } from "@/components/home/appointment-section"
import { CtaSection } from "@/components/home/cta-section"
import { PartnersSection } from "@/components/home/partners-section"
import { ProjectSection } from "@/components/home/projects-section"
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/seo/json-ld"

export const metadata: Metadata = {
  title: "Home Interior Design in Bangladesh",
  description:
    "Home interior design in Bangladesh by Interior Concepts Studio. Residential and office interior planning, cost guidance, and full project execution.",
  keywords: [
    "home interior design in bangladesh",
    "interior design in bangladesh",
    "বাসা ইন্টেরিয়রের খরচ কত",
    "বাসা ইন্টেরিয়র করতে সর্বনিম্ন কত টাকা লাগবে",
    "অফিস ইন্টেরিয়র করতে কত টাকা লাগবে",
    "বাসার ইন্টেরিয়র বা অন্দরসজ্জা",
  ],
  alternates: {
    canonical: "/",
  },
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }]} />
      <FaqJsonLd />
     
      <HomeHeroSection />
      <InspiredSection />
      <TrustFiguresSection />
      <ProcessSection />
      <ServicesSection />
      <ProjectSection />
      <AppointmentSection />
      <PartnersSection />
      <CtaSection />
    </main>
  )
}
