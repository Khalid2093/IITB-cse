import { Footer } from "@/components/footer";
import HeroSection from "@/components/heroSection";
import { InsightsPage } from "@/components/insightsPage";
import {
  JoinUsBanner,
  JoinUsBanner2,
  JoinUsBanner3,
} from "@/components/joinUsBanner";
import { MoreAboutSection } from "@/components/moreAboutSection";
import Navbar from "@/components/navbar";
import { ResearchAreas } from "@/components/researchAreas";
import {
  WelcomeSection,
  WelcomeSectionReverse,
} from "@/components/welcomeSelection";
import React from "react";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <JoinUsBanner />
      <WelcomeSection />
      <InsightsPage />
      <ResearchAreas />

      <JoinUsBanner2 />
      <WelcomeSectionReverse />
      <MoreAboutSection />
      <JoinUsBanner3 />

      <Footer />
    </div>
  );
}
