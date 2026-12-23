"use client";

import { useState } from "react";
import type { PortfolioProject } from "@/data/studio";
import { AboutSection } from "./AboutSection";
import { ContactSection } from "./ContactSection";
import { ExpertiseAndIndustriesSection } from "./ExpertiseAndIndustriesSection";
import { FaqAndCtaSection } from "./FaqAndCtaSection";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { Footer } from "./Footer";
import { HeroSection } from "./HeroSection";
import { LivePreviewOverlay } from "./LivePreviewOverlay";
import { Navbar } from "./Navbar";
import { PortfolioSection } from "./PortfolioSection";
import { RightScrollMascot } from "./RightScrollMascot";
import { ServicesSection } from "./ServicesSection";
import { WhyChooseAndProcess } from "./WhyChooseAndProcess";

export function MggWebsite() {
  const [previewProject, setPreviewProject] = useState<PortfolioProject | null>(
    null
  );
  const [selectedService, setSelectedService] = useState<string>("");

  const handleSelectServiceForContact = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#080808] text-[#F7F7F8]">
      <Navbar />

      <main>
        <HeroSection />
        <PortfolioSection onOpenPreview={setPreviewProject} />
        <AboutSection />
        <ServicesSection
          onSelectServiceForContact={handleSelectServiceForContact}
        />
        <ExpertiseAndIndustriesSection />
        <WhyChooseAndProcess />
        <FaqAndCtaSection />
        <ContactSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>

      <Footer />

      <LivePreviewOverlay
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
      <RightScrollMascot />
      <FloatingWhatsApp />
    </div>
  );
}
