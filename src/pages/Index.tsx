import { useState, useRef, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import HeroSection from "@/components/HeroSection";
import TerminalSection from "@/components/TerminalSection";
import PotentialSection from "@/components/PotentialSection";
import QuestionnaireSection from "@/components/QuestionnaireSection";
import MetricsSection from "@/components/MetricsSection";

type Section = "hero" | "terminal" | "potential" | "questionnaire" | "metrics";

const Index = () => {
  const [section, setSection] = useState<Section>("hero");
  const containerRef = useRef<HTMLDivElement>(null);

  const scrollToTop = useCallback(() => {
    containerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const goTo = useCallback((s: Section) => {
    setSection(s);
    setTimeout(scrollToTop, 100);
  }, [scrollToTop]);

  return (
    <div ref={containerRef} className="min-h-screen bg-background overflow-y-auto">
      {/* Persistent nav bar after hero */}
      {section !== "hero" && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3 bg-background/80 backdrop-blur-md border-b border-border"
        >
          <div className="font-gaming text-sm neon-text tracking-wider"><div className="font-gaming text-sm neon-text tracking-wider">FitUni</div></div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-glow-pulse" />
            <span className="font-terminal text-[10px] text-muted-foreground">ONLINE</span>
          </div>
        </motion.div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={section}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {section === "hero" && <HeroSection onStart={() => goTo("terminal")} />}
          {section === "terminal" && <TerminalSection onComplete={() => goTo("potential")} />}
          {section === "potential" && <PotentialSection onDiscover={() => goTo("questionnaire")} />}
          {section === "questionnaire" && <QuestionnaireSection onComplete={() => goTo("metrics")} />}
          {section === "metrics" && <MetricsSection />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Index;
