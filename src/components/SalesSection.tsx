import { motion } from "framer-motion";
import { Check, Star, Zap, Crown } from "lucide-react";

const plans = [
  {
    name: "Primary",
    icon: Zap,
    price: "29,90",
    period: "/mês",
    features: [
      "Plano de treino personalizado",
      "Acompanhamento de métricas",
      "Suporte por chat",
      "Acesso ao app completo",
    ],
    popular: false,
    cta: "COMEÇAR AGORA",
  },
  {
    name: "Focuz",
    icon: Star,
    price: "49,90",
    period: "/mês",
    features: [
      "Tudo do Primary",
      "Plano nutricional incluso",
      "Coach de disciplina IA",
      "Relatórios semanais avançados",
      "Grupo exclusivo de elite",
    ],
    popular: true,
    cta: "ESCOLHA DE 94% DOS JOGADORES",
    badge: "MAIS POPULAR",
  },
  {
    name: "Intensive",
    icon: Crown,
    price: "89,90",
    period: "/mês",
    features: [
      "Tudo do Focuz",
      "Consultoria 1-on-1 semanal",
      "Plano de sono e recovery",
      "Prioridade no suporte",
      "Acesso vitalício a atualizações",
      "Badge exclusiva de Elite",
    ],
    popular: false,
    cta: "IR ALÉM DO LIMITE",
  },
];

const SalesSection = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-gaming text-xl md:text-2xl text-foreground text-center mb-2 tracking-wide"
      >
        Seu plano está pronto.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.15 }}
        className="font-gaming text-lg text-primary text-center mb-10 tracking-wide"
      >
        Só falta você.
      </motion.p>

      <div className="w-full max-w-lg space-y-4">
        {plans.map((plan, i) => {
          const Icon = plan.icon;
          return (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`relative rounded-xl border p-5 transition-all ${
                plan.popular
                  ? "border-primary bg-primary/5 shadow-[0_0_30px_hsl(130_100%_50%/0.1)]"
                  : "border-border bg-card"
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-primary rounded-full font-gaming text-[10px] text-primary-foreground tracking-widest">
                  {plan.badge}
                </div>
              )}

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${plan.popular ? "bg-primary/20" : "bg-muted"}`}>
                    <Icon className={`w-5 h-5 ${plan.popular ? "text-primary" : "text-muted-foreground"}`} />
                  </div>
                  <div>
                    <h3 className={`font-gaming text-base tracking-wider ${plan.popular ? "neon-text" : "text-foreground"}`}>
                      {plan.name}
                    </h3>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`font-gaming text-2xl ${plan.popular ? "text-primary" : "text-foreground"}`}>
                    R${plan.price}
                  </span>
                  <span className="font-terminal text-xs text-muted-foreground">{plan.period}</span>
                </div>
              </div>

              <div className="space-y-2 mb-5">
                {plan.features.map((feat) => (
                  <div key={feat} className="flex items-center gap-2">
                    <Check className={`w-3.5 h-3.5 flex-shrink-0 ${plan.popular ? "text-primary" : "text-muted-foreground"}`} />
                    <span className="font-terminal text-xs text-foreground/80">{feat}</span>
                  </div>
                ))}
              </div>

              <button
                className={`w-full py-3 rounded-lg font-gaming text-xs tracking-wider transition-all ${
                  plan.popular
                    ? "bg-primary/15 border border-primary text-primary hover:bg-primary/25 shadow-[0_0_15px_hsl(130_100%_50%/0.15)]"
                    : "bg-muted/50 border border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"
                }`}
              >
                {plan.cta}
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Trust badges */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
        className="mt-8 flex flex-col items-center gap-3"
      >
        <div className="flex items-center gap-4 font-terminal text-[10px] text-muted-foreground/60">
          <span>🔒 Pagamento seguro</span>
          <span>•</span>
          <span>Cancele quando quiser</span>
          <span>•</span>
          <span>7 dias grátis</span>
        </div>
      </motion.div>
    </section>
  );
};

export default SalesSection;
