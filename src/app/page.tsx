import { Hero } from "@/components/home/Hero";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { HowIBuild } from "@/components/home/HowIBuild";
import { CodingWorkflows } from "@/components/home/CodingWorkflows";
import { ProductExecutionSystems } from "@/components/home/ProductExecutionSystems";
import { FounderToolbelt } from "@/components/home/FounderToolbelt";
import { SkillsPreview } from "@/components/home/SkillsPreview";
import { WhatIBuild } from "@/components/home/WhatIBuild";
import { CallToAction } from "@/components/home/CallToAction";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-cyan-500/30">
      <Hero />
      <FeaturedWork />
      <HowIBuild />
      <CodingWorkflows />
      <ProductExecutionSystems />
      <FounderToolbelt />
      <SkillsPreview />
      <WhatIBuild />
      <CallToAction />
    </main>
  );
}
