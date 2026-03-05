import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";

interface PotentialSectionProps {
  onDiscover: () => void;
}

const attributes = [
  { label: "Disciplina", value: 0.3 },
  { label: "Saúde", value: 0.5 },
  { label: "Foco", value: 0.2 },
  { label: "Energia", value: 0.4 },
  { label: "Produtividade", value: 0.35 },
  { label: "Bem-estar", value: 0.45 },
];

const RadarChart = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = 280;
    canvas.width = size;
    canvas.height = size;
    const cx = size / 2;
    const cy = size / 2;
    const r = 100;
    const levels = 5;
    const n = attributes.length;

    const getPoint = (i: number, radius: number) => {
      const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
      return { x: cx + Math.cos(angle) * radius, y: cy + Math.sin(angle) * radius };
    };

    // Grid
    for (let lvl = 1; lvl <= levels; lvl++) {
      const lr = (r * lvl) / levels;
      ctx.beginPath();
      for (let i = 0; i <= n; i++) {
        const p = getPoint(i % n, lr);
        i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = `rgba(0, 255, 65, ${0.1 + lvl * 0.03})`;
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }

    // Axes
    for (let i = 0; i < n; i++) {
      const p = getPoint(i, r);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(p.x, p.y);
      ctx.strokeStyle = "rgba(0, 255, 65, 0.15)";
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }

    // Data area
    ctx.beginPath();
    for (let i = 0; i <= n; i++) {
      const attr = attributes[i % n];
      const p = getPoint(i % n, r * attr.value);
      i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
    }
    ctx.fillStyle = "rgba(0, 255, 65, 0.1)";
    ctx.fill();
    ctx.strokeStyle = "rgba(0, 255, 65, 0.8)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Points
    for (let i = 0; i < n; i++) {
      const attr = attributes[i];
      const p = getPoint(i, r * attr.value);
      ctx.beginPath();
      ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
      ctx.fillStyle = "hsl(130, 100%, 50%)";
      ctx.fill();
    }

    // Labels
    ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
    ctx.font = "11px 'Orbitron', sans-serif";
    ctx.textAlign = "center";
    for (let i = 0; i < n; i++) {
      const p = getPoint(i, r + 25);
      ctx.fillText(attributes[i].label, p.x, p.y + 4);
    }
  }, []);

  return <canvas ref={canvasRef} className="w-[280px] h-[280px]" />;
};

const PotentialSection = ({ onDiscover }: PotentialSectionProps) => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex items-center gap-3 mb-6"
      >
        <div className="font-gaming text-lg neon-text tracking-wider">FitUni</div>
      </motion.div>

      {/* Avatar */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="w-16 h-16 rounded-full border-2 border-primary/30 bg-muted flex items-center justify-center mb-4"
      >
        <span className="font-gaming text-xs text-muted-foreground">?</span>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="text-center text-foreground/80 max-w-sm mb-8 text-sm md:text-base"
      >
        Seu maior desafio é o foco. Seu maior desafio é o foco. O <span className="neon-text font-bold">FitUni</span> sabe exatamente o que você precisa. sabe exatamente o que você precisa.
      </motion.p>

      {/* Radar Chart */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="relative mb-4"
      >
        <RadarChart />
        <div className="absolute -inset-4 bg-primary/5 blur-2xl rounded-full pointer-events-none" />
      </motion.div>

      {/* Score */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.7 }}
        className="font-gaming text-3xl text-destructive mb-2"
      >
        3.4
      </motion.div>
      <p className="font-terminal text-xs text-muted-foreground mb-10">NÍVEL ATUAL: INICIADO</p>

      {/* CTA Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.9 }}
        onClick={onDiscover}
        className="relative group w-full max-w-sm"
      >
        <div className="absolute -inset-1 bg-primary/20 rounded-lg blur-md animate-pulse-neon" />
        <div className="relative flex items-center justify-center gap-3 w-full py-4 bg-primary/10 border border-primary/50 rounded-lg font-gaming text-sm md:text-base text-primary tracking-wider hover:bg-primary/20 transition-all">
          DESCOBRIR MEU POTENCIAL
          <ArrowRight className="w-4 h-4" />
        </div>
      </motion.button>
    </section>
  );
};

export default PotentialSection;
