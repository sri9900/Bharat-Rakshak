"use client";

import dynamic from "next/dynamic";
import HeroSection from "@/components/sections/HeroSection";
import ProblemSection from "@/components/sections/ProblemSection";
import ImpactSection from "@/components/sections/ImpactSection";
import IdexSection from "@/components/sections/IdexSection";
import AboutSection from "@/components/sections/AboutSection";
import ConnectSection from "@/components/sections/ConnectSection";
import FooterSection from "@/components/sections/FooterSection";
import SolutionSection from "@/components/sections/SolutionSection";
import VisualViewSection from "@/components/sections/VisualViewSection";
import TopHeader from "@/components/TopHeader";
import SidebarTracker from "@/components/SidebarTracker";

const CircleCursor = dynamic(() => import("@/components/CircleCursor"), {
  ssr: false,
});

export default function Home() {
  return (
    <>
      <TopHeader />
      <SidebarTracker />
      <CircleCursor />

      <main className="appMain">
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <VisualViewSection />
        <ImpactSection />
        <IdexSection />
        <AboutSection />
        <ConnectSection />
        <FooterSection />
      </main>
    </>
  );
}
