import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface TerminalSectionProps {
  onComplete: () => void;
}

const lines = [
  "> Estabelecendo conexão segura...",
  "> Autenticando ID Único...",
  "> Carregando banco de dados de desempenho...",
  "> SINC_SUCESSO. NÍVEL ATUAL: INICIADO.",
];

const TerminalSection = ({ onComplete }: TerminalSectionProps) => {
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [showDialog, setShowDialog] = useState(false);

  useEffect(() => {
    if (visibleLines < lines.length) {
      const timer = setTimeout(() => setVisibleLines((v) => v + 1), 800);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => setShowDialog(true), 600);
      return () => clearTimeout(timer);
    }
  }, [visibleLines]);

  useEffect(() => {
    if (showDialog) {
      const timer = setTimeout(onComplete, 2000);
      return () => clearTimeout(timer);
    }
  }, [showDialog, onComplete]);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center gap-3 mb-8"
      >
        <div className="font-gaming text-xl neon-text tracking-wider">FitUni</div>
        <div className="w-2 h-2 rounded-full bg-primary animate-glow-pulse" />
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="font-gaming text-sm md:text-base text-primary/70 tracking-widest mb-8"
      >
        SINCRONIZANDO PERFIL DO JOGADOR...
      </motion.p>

      {/* Terminal window */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
        className="w-full max-w-lg neon-border rounded-lg overflow-hidden bg-card"
      >
        {/* Terminal header */}
        <div className="flex items-center gap-2 px-4 py-2 border-b border-border">
          <div className="w-3 h-3 rounded-full bg-destructive/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-primary/80" />
          <span className="ml-2 font-terminal text-xs text-muted-foreground"><span className="ml-2 font-terminal text-xs text-muted-foreground">fituni_terminal_v2.0</span></span>
        </div>

        {/* Terminal body */}
        <div className="p-4 md:p-6 font-terminal text-sm md:text-base space-y-2 min-h-[200px]">
          {lines.slice(0, visibleLines).map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className={i === lines.length - 1 ? "text-primary font-bold" : "text-primary/70"}
            >
              {line}
            </motion.div>
          ))}
          {visibleLines < lines.length && (
            <span className="inline-block w-2 h-4 bg-primary animate-glow-pulse" />
          )}
        </div>
      </motion.div>

      {/* Dialog box */}
      {showDialog && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 w-full max-w-lg"
        >
          <div className="neon-border rounded-lg bg-card p-4">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2.5 h-2.5 rounded-full bg-destructive/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
              <div className="w-2.5 h-2.5 rounded-full bg-primary/60" />
            </div>
            <p className="font-terminal text-sm text-primary">
              Sistema: &gt; A sua evolução estruturada está pronta.
            </p>
          </div>
        </motion.div>
      )}

      {/* Music indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="fixed top-4 right-4 flex items-center gap-1"
      >
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="w-0.5 rounded-full bg-primary"
            style={{
              height: `${10 + i * 3}px`,
              animation: `glow-pulse ${0.5 + i * 0.2}s ease-in-out infinite`,
            }}
          />
        ))}
      </motion.div>
    </section>
  );
};

export default TerminalSection;
