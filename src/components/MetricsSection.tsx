import { motion } from "framer-motion";
import { ArrowRight, Ruler, Dumbbell } from "lucide-react";
import { useState, useMemo } from "react";

const MetricsSection = () => {
  const [height, setHeight] = useState(181);
  const [weight, setWeight] = useState(64);
  const [submitted, setSubmitted] = useState(false);

  const bmi = useMemo(() => {
    const h = height / 100;
    return parseFloat((weight / (h * h)).toFixed(1));
  }, [height, weight]);

  const bmiCategory = useMemo(() => {
    if (bmi < 18.5) return { label: "Abaixo do peso", color: "text-yellow-400", position: (bmi / 40) * 100 };
    if (bmi < 25) return { label: "Peso ideal", color: "text-primary", position: (bmi / 40) * 100 };
    if (bmi < 30) return { label: "Sobrepeso", color: "text-orange-400", position: (bmi / 40) * 100 };
    return { label: "Obeso", color: "text-destructive", position: (bmi / 40) * 100 };
  }, [bmi]);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
      {/* Progress bar */}
      <div className="w-full max-w-lg mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="font-terminal text-xs text-muted-foreground">Pergunta 6 de 6</span>
          <span className="font-terminal text-xs text-primary">100%</span>
        </div>
        <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full"
            style={{ width: "100%", boxShadow: "0 0 10px hsl(130 100% 50% / 0.5)" }}
          />
        </div>
      </div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-gaming text-xl md:text-2xl text-foreground text-center mb-10 tracking-wide"
      >
        Última etapa: suas métricas
      </motion.h2>

      <div className="w-full max-w-lg space-y-8">
        {/* Height slider */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Ruler className="w-4 h-4 text-primary" />
              <span className="font-gaming text-xs text-muted-foreground tracking-wider">ALTURA</span>
            </div>
            <span className="font-gaming text-lg neon-text">{height} cm</span>
          </div>
          <input
            type="range"
            min={140}
            max={210}
            value={height}
            onChange={(e) => setHeight(Number(e.target.value))}
            className="w-full h-1 rounded-full appearance-none cursor-pointer bg-muted accent-primary
              [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 
              [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary 
              [&::-webkit-slider-thumb]:shadow-[0_0_10px_hsl(130,100%,50%,0.5)]"
          />
          <div className="flex justify-between font-terminal text-[10px] text-muted-foreground">
            <span>140cm</span>
            <span>210cm</span>
          </div>
        </motion.div>

        {/* Weight slider */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="space-y-3"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Dumbbell className="w-4 h-4 text-primary" />
              <span className="font-gaming text-xs text-muted-foreground tracking-wider">PESO</span>
            </div>
            <span className="font-gaming text-lg neon-text">{weight} kg</span>
          </div>
          <input
            type="range"
            min={40}
            max={150}
            value={weight}
            onChange={(e) => setWeight(Number(e.target.value))}
            className="w-full h-1 rounded-full appearance-none cursor-pointer bg-muted accent-primary
              [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5 
              [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary 
              [&::-webkit-slider-thumb]:shadow-[0_0_10px_hsl(130,100%,50%,0.5)]"
          />
          <div className="flex justify-between font-terminal text-[10px] text-muted-foreground">
            <span>40kg</span>
            <span>150kg</span>
          </div>
        </motion.div>

        {/* BMI Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="neon-border rounded-lg p-6 bg-card relative overflow-hidden"
        >
          {bmi >= 18.5 && bmi < 25 && (
            <div className="absolute top-3 right-3 px-2 py-0.5 bg-primary/20 border border-primary/40 rounded text-[10px] font-gaming text-primary tracking-wider">
              Peso ideal
            </div>
          )}
          <p className="font-gaming text-xs text-muted-foreground tracking-wider mb-4">Seu IMC</p>
          <div className={`font-gaming text-5xl mb-4 ${bmiCategory.color}`}
            style={{ textShadow: bmi >= 18.5 && bmi < 25 ? "var(--neon-text-shadow)" : "none" }}>
            {bmi}
          </div>

          {/* BMI bar */}
          <div className="relative h-2 rounded-full overflow-hidden mb-2"
            style={{ background: "linear-gradient(to right, #facc15, #00ff41, #f97316, #ef4444)" }}>
            <div
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-foreground border-2 border-background shadow-lg"
              style={{ left: `${Math.min(Math.max((bmi / 40) * 100, 2), 98)}%`, transform: "translate(-50%, -50%)" }}
            />
          </div>
          <div className="flex justify-between font-terminal text-[10px] text-muted-foreground">
            <span>Abaixo</span>
            <span>Ideal</span>
            <span>Sobre</span>
            <span>Obeso</span>
          </div>
        </motion.div>

        {/* Submit button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          onClick={() => setSubmitted(true)}
          className="relative group w-full"
        >
          <div className="absolute -inset-1 bg-primary/20 rounded-lg blur-md animate-pulse-neon" />
          <div className="relative flex items-center justify-center gap-3 w-full py-4 bg-primary/10 border border-primary/50 rounded-lg font-gaming text-sm text-primary tracking-wider hover:bg-primary/20 transition-all">
            {submitted ? "PERFIL ANALISADO ✓" : "ANALISAR MEU PERFIL"}
            {!submitted && <ArrowRight className="w-4 h-4" />}
          </div>
        </motion.button>

        {/* Skip link */}
        <p className="text-center font-terminal text-xs text-muted-foreground/50 hover:text-muted-foreground cursor-pointer transition-colors">
          Prefiro não informar
        </p>
      </div>
    </section>
  );
};

export default MetricsSection;
