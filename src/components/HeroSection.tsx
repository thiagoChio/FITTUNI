import { motion } from "framer-motion";
import { Play } from "lucide-react";
import MatrixRain from "./MatrixRain";

interface HeroSectionProps {
  onStart: () => void;
}

const HeroSection = ({ onStart }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <MatrixRain />
      
      {/* Hex grid background */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='70' viewBox='0 0 60 70' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l26 15v30L30 60 4 45V15z' fill='none' stroke='%2300ff41' stroke-width='0.5'/%3E%3C/svg%3E")`,
        backgroundSize: '60px 70px'
      }} />

      <div className="relative z-10 flex flex-col items-center gap-8 px-4">
        {/* NEXUS Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          <div className="font-gaming text-6xl md:text-8xl font-black tracking-wider neon-text">
            FitU<span className="relative">
              n
              <span className="absolute -inset-2 bg-primary/10 blur-xl rounded-full" />
            </span>i
          </div>
          <div className="absolute -inset-8 bg-primary/5 blur-3xl rounded-full animate-glow-pulse" />
        </motion.div>

        {/* Welcome text */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-gaming text-2xl md:text-4xl font-bold text-foreground tracking-widest text-center"
        >
          BEM-VINDO, JOGADOR.
        </motion.h1>

        {/* Start button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          onClick={onStart}
          className="relative group mt-8"
        >
          <div className="absolute -inset-1 bg-primary/20 rounded-lg blur-md group-hover:bg-primary/30 transition-all animate-pulse-neon" />
          <div className="relative flex items-center gap-3 px-10 py-4 bg-primary/10 border border-primary/50 rounded-lg font-gaming text-lg md:text-xl text-primary tracking-wider hover:bg-primary/20 transition-all">
            <Play className="w-5 h-5 fill-primary" />
            INICIAR SISTEMA
          </div>
        </motion.button>

        {/* Scan line effect */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="w-full h-px bg-primary/20 animate-scan-line" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
