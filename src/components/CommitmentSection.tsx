import { motion } from "framer-motion";
import { ArrowRight, Flame, Sword, Shield, Zap } from "lucide-react";
import { useState } from "react";

interface CommitmentSectionProps {
  onComplete: () => void;
}

const options = [
  {
    icon: Shield,
    label: "Quero melhorar aos poucos",
    desc: "Passo a passo, sem pressão",
    level: 1,
  },
  {
    icon: Flame,
    label: "Estou disposto a me dedicar",
    desc: "Vou seguir o plano com consistência",
    level: 2,
  },
  {
    icon: Zap,
    label: "Quero resultados sérios",
    desc: "Vou dar o meu máximo todos os dias",
    level: 3,
  },
  {
    icon: Sword,
    label: "Vou destruir meu eu anterior",
    desc: "Sem desculpas. Transformação total.",
    level: 4,
  },
];

const CommitmentSection = ({ onComplete }: CommitmentSectionProps) => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
      {/* Progress bar */}
      <div className="w-full max-w-lg mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="font-terminal text-xs text-muted-foreground">Etapa final</span>
          <span className="font-terminal text-xs text-primary">Comprometimento</span>
        </div>
        <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary rounded-full transition-all duration-500"
            style={{ width: "100%", boxShadow: "0 0 10px hsl(130 100% 50% / 0.5)" }}
          />
        </div>
      </div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-gaming text-xl md:text-2xl text-foreground text-center mb-3 tracking-wide"
      >
        Última etapa: confirme seu comprometimento
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="font-terminal text-xs text-muted-foreground text-center mb-10 max-w-sm"
      >
        Seu nível de dedicação define a intensidade do seu plano personalizado.
      </motion.p>

      <div className="w-full max-w-lg space-y-3">
        {options.map((opt, i) => {
          const Icon = opt.icon;
          const isSelected = selected === i;
          return (
            <motion.button
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelected(i)}
              className={`w-full flex items-center gap-4 p-4 rounded-lg border transition-all text-left ${
                isSelected
                  ? "border-primary bg-primary/10 shadow-[0_0_20px_hsl(130_100%_50%/0.15)]"
                  : "border-border bg-card hover:border-primary/30"
              }`}
            >
              <div className={`p-2 rounded-lg ${isSelected ? "bg-primary/20" : "bg-muted"}`}>
                <Icon className={`w-5 h-5 ${isSelected ? "text-primary" : "text-muted-foreground"}`} />
              </div>
              <div className="flex-1">
                <p className={`font-gaming text-sm tracking-wide ${isSelected ? "text-primary" : "text-foreground"}`}>
                  {opt.label}
                </p>
                <p className="font-terminal text-xs text-muted-foreground mt-0.5">{opt.desc}</p>
              </div>
              {/* Intensity dots */}
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((dot) => (
                  <div
                    key={dot}
                    className={`w-1.5 h-1.5 rounded-full ${
                      dot <= opt.level
                        ? isSelected
                          ? "bg-primary shadow-[0_0_4px_hsl(130_100%_50%/0.5)]"
                          : "bg-primary/40"
                        : "bg-muted"
                    }`}
                  />
                ))}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* CTA */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        onClick={() => selected !== null && onComplete()}
        disabled={selected === null}
        className="relative group w-full max-w-lg mt-8"
      >
        <div className={`absolute -inset-1 rounded-lg blur-md transition-all ${selected !== null ? "bg-primary/20 animate-pulse-neon" : "bg-transparent"}`} />
        <div className={`relative flex items-center justify-center gap-3 w-full py-4 border rounded-lg font-gaming text-sm tracking-wider transition-all ${
          selected !== null
            ? "bg-primary/10 border-primary/50 text-primary hover:bg-primary/20"
            : "bg-muted/30 border-border text-muted-foreground cursor-not-allowed"
        }`}>
          CONFIRMAR COMPROMETIMENTO
          <ArrowRight className="w-4 h-4" />
        </div>
      </motion.button>
    </section>
  );
};

export default CommitmentSection;
