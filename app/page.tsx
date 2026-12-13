import React from "react";
import { SiteHeader } from "@/components/site-header";
import { HeroSection } from "@/components/hero-section";
import { IntroductionSection } from "@/components/introduction-section";
import { PrinciplesSection } from "@/components/principles-section";
import { CapabilitiesSection } from "@/components/capabilities-section";
import { ApproachSection } from "@/components/approach-section";
import { EnquirySection } from "@/components/enquiry-section";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <HeroSection />
        <IntroductionSection />
        <PrinciplesSection />
        <CapabilitiesSection />
        <ApproachSection />
        <EnquirySection />
      </main>
      <SiteFooter />
      <nav className="actionbar" aria-label="Quick actions">
        <a className="btn btn--primary" href="#enquiry">
          Start a conversation
        </a>
      </nav>
    </>
  );
}
