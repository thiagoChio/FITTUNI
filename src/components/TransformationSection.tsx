import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState, useEffect, useRef, useCallback } from "react";

interface TransformationSectionProps {
  onComplete: () => void;
}

const attributes = [
  { label: "Disciplina", base: 0.3 },
  { label: "Saúde", base: 0.5 },
  { label: "Foco", base: 0.2 },
  { label: "Energia", base: 0.4 },
  { label: "Produtividade", base: 0.35 },
  { label: "Bem-estar", base: 0.45 },
];

const projections: Record<number, number[]> = {
  0: [0.3, 0.5, 0.2, 0.4, 0.35, 0.45],
  30: [0.5, 0.65, 0.45, 0.6, 0.55, 0.6],
  60: [0.7, 0.8, 0.65, 0.75, 0.7, 0.75],
  90: [0.9, 0.95, 0.85, 0.9, 0.88, 0.92],
};

const scores: Record<number, number> = { 0: 3.4, 30: 5.8, 60: 7.6, 90: 9.2 };

const RadarChart = ({ values, animKey }: { values: number[]; animKey: number }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);
  const currentValues = useRef(attributes.map((a) => a.base));

  const draw = useCallback((ctx: CanvasRenderingContext2D, size: number, vals: number[]) => {
    const cx = size / 2;
    const cy = size / 2;
    const r = 100;
    const levels = 5;
    const n = attributes.length;

    const getPoint = (i: number, radius: number) => {
      const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
      return { x: cx + Math.cos(angle) * radius, y: cy + Math.sin(angle) * radius };
    };

    ctx.clearRect(0, 0, size, size);

    // Grid
    for (let lvl = 1; lvl <= levels; lvl++) {
      const lr = (r * lvl) / levels;
      ctx.beginPath();
      for (let i = 0; i <= n; i++) {
        const p = getPoint(i % n, lr);
        i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
      }
      ctx.strokeStyle = `rgba(0, 255, 65, ${0.08 + lvl * 0.03})`;
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }

    // Axes
    for (let i = 0; i < n; i++) {
      const p = getPoint(i, r);
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(p.x, p.y);
      ctx.strokeStyle = "rgba(0, 255, 65, 0.12)";
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }

    // Data area
    ctx.beginPath();
    for (let i = 0; i <= n; i++) {
      const p = getPoint(i % n, r * vals[i % n]);
      i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
    }
    ctx.fillStyle = "rgba(0, 255, 65, 0.12)";
    ctx.fill();
    ctx.strokeStyle = "rgba(0, 255, 65, 0.9)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Glow
    ctx.beginPath();
    for (let i = 0; i <= n; i++) {
      const p = getPoint(i % n, r * vals[i % n]);
      i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
    }
    ctx.strokeStyle = "rgba(0, 255, 65, 0.3)";
    ctx.lineWidth = 6;
    ctx.stroke();

    // Points
    for (let i = 0; i < n; i++) {
      const p = getPoint(i, r * vals[i]);
      ctx.beginPath();
      ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = "hsl(130, 100%, 50%)";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(p.x, p.y, 7, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(0, 255, 65, 0.3)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Labels
    ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
    ctx.font = "11px 'Orbitron', sans-serif";
    ctx.textAlign = "center";
    for (let i = 0; i < n; i++) {
      const p = getPoint(i, r + 28);
      ctx.fillText(attributes[i].label, p.x, p.y + 4);
    }
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const size = 280;
    canvas.width = size;
    canvas.height = size;

    const targetValues = values;
    const startValues = [...currentValues.current];
    const duration = 600;
    const startTime = performance.now();

    const animate = (time: number) => {
      const elapsed = time - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic

      const interpolated = startValues.map((sv, i) => sv + (targetValues[i] - sv) * eased);
      currentValues.current = interpolated;
      draw(ctx, size, interpolated);

      if (progress < 1) {
        animRef.current = requestAnimationFrame(animate);
      }
    };

    animRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animRef.current);
  }, [animKey, values, draw]);

  return <canvas ref={canvasRef} className="w-[280px] h-[280px]" />;
};

const TransformationSection = ({ onComplete }: TransformationSectionProps) => {
  const [period, setPeriod] = useState<number>(0);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-gaming text-xl md:text-2xl text-foreground text-center mb-2 tracking-wide"
      >
        Sua Transformação
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="font-terminal text-xs text-muted-foreground text-center mb-8"
      >
        Veja como seus atributos podem evoluir com o FitUni
      </motion.p>

      {/* Period selector */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="flex gap-2 mb-8"
      >
        {[
          { label: "ATUAL", value: 0 },
          { label: "30 DIAS", value: 30 },
          { label: "60 DIAS", value: 60 },
          { label: "90 DIAS", value: 90 },
        ].map((opt) => (
          <button
            key={opt.value}
            onClick={() => setPeriod(opt.value)}
            className={`px-4 py-2 rounded-lg font-gaming text-xs tracking-wider border transition-all ${
              period === opt.value
                ? "bg-primary/15 border-primary text-primary shadow-[0_0_12px_hsl(130_100%_50%/0.2)]"
                : "bg-card border-border text-muted-foreground hover:border-primary/30"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </motion.div>

      {/* Radar Chart */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="relative mb-6"
      >
        <RadarChart values={projections[period]} animKey={period} />
        <div className="absolute -inset-4 bg-primary/5 blur-2xl rounded-full pointer-events-none" />
      </motion.div>

      {/* Score */}
      <AnimatePresence mode="wait">
        <motion.div
          key={period}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.3 }}
          className="text-center mb-2"
        >
          <div
            className={`font-gaming text-5xl mb-1 ${
              period === 0 ? "text-destructive" : period <= 30 ? "text-yellow-400" : "text-primary"
            }`}
            style={{
              textShadow: period >= 60 ? "var(--neon-text-shadow)" : "none",
            }}
          >
            {scores[period]}
          </div>
          <p className="font-terminal text-xs text-muted-foreground">
            {period === 0 && "NÍVEL ATUAL: INICIADO"}
            {period === 30 && "PROJEÇÃO: INTERMEDIÁRIO"}
            {period === 60 && "PROJEÇÃO: AVANÇADO"}
            {period === 90 && "PROJEÇÃO: ELITE"}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Attribute deltas */}
      {period > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm mt-4 mb-8 space-y-2"
        >
          {attributes.map((attr, i) => {
            const current = projections[0][i];
            const projected = projections[period][i];
            const gain = Math.round((projected - current) * 100);
            return (
              <div key={attr.label} className="flex items-center justify-between">
                <span className="font-terminal text-xs text-muted-foreground w-24">{attr.label}</span>
                <div className="flex-1 mx-3 h-1 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: `${current * 100}%` }}
                    animate={{ width: `${projected * 100}%` }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="h-full bg-primary rounded-full"
                    style={{ boxShadow: "0 0 6px hsl(130 100% 50% / 0.4)" }}
                  />
                </div>
                <span className="font-gaming text-xs text-primary w-12 text-right">+{gain}%</span>
              </div>
            );
          })}
        </motion.div>
      )}

      {/* CTA */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
        onClick={onComplete}
        className="relative group w-full max-w-sm mt-4"
      >
        <div className="absolute -inset-1 bg-primary/20 rounded-lg blur-md animate-pulse-neon" />
        <div className="relative flex items-center justify-center gap-3 w-full py-4 bg-primary/10 border border-primary/50 rounded-lg font-gaming text-sm text-primary tracking-wider hover:bg-primary/20 transition-all">
          QUERO ESSA TRANSFORMAÇÃO
          <ArrowRight className="w-4 h-4" />
        </div>
      </motion.button>
    </section>
  );
};

export default TransformationSection;
