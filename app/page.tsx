import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { CompanyOverview } from "@/components/company-overview"
import { ServicesSection } from "@/components/services-section"
import { ProjectsSection } from "@/components/projects-section"
import { ImpactSection } from "@/components/impact-section"
import { WhyChooseSection } from "@/components/why-choose-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ClientsSection } from "@/components/clients-section"
import { CareersSection } from "@/components/careers-section"
import { ComplianceSection } from "@/components/compliance-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <CompanyOverview />
      <ServicesSection />
      <ProjectsSection />
      <ImpactSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <ClientsSection />
      <ComplianceSection />
      <CareersSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
