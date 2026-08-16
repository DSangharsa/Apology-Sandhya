import { Hero } from "@/components/apology/Hero";
import { RealizationSection } from "@/components/apology/RealizationSection";
import { UnderstandingSection } from "@/components/apology/UnderstandingSection";
import { ApologySection } from "@/components/apology/ApologySection";
import { MeaningSection } from "@/components/apology/MeaningSection";
import { PromiseSection } from "@/components/apology/PromiseSection";
import { LetterSection } from "@/components/apology/LetterSection";
import { ForgivenessSection } from "@/components/apology/ForgivenessSection";
import { ClosingSection } from "@/components/apology/ClosingSection";
import { Navigation } from "@/components/apology/Navigation";
import { ParticleBackground } from "@/components/ui/ParticleBackground";
import { MusicPlayer } from "@/components/ui/MusicPlayer";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <ParticleBackground />
      <Navigation />
      <MusicPlayer />

      <main className="relative z-10">
        <Hero />
        <RealizationSection />
        <UnderstandingSection />
        <ApologySection />
        <MeaningSection />
        <PromiseSection />
        <LetterSection />
        <ForgivenessSection />
        <ClosingSection />
      </main>
    </div>
  );
}
