import { motion } from "framer-motion";
import { ArrowRight, Target, Flame, Moon, Brain } from "lucide-react";
import { useState } from "react";

const questions = [
  {
    title: "O que está te travando agora?",
    options: [
      { icon: Target, label: "Falta de disciplina", desc: "Sei o que fazer, mas não consigo manter" },
      { icon: Flame, label: "Falta de motivação", desc: "Tenho dificuldade em manter o ritmo" },
      { icon: Moon, label: "Falta de tempo", desc: "Quero melhorar mas a rotina é corrida" },
      { icon: Brain, label: "Falta de foco", desc: "Me distraio fácil e perco produtividade" },
    ],
  },
  {
    title: "Qual é o seu principal objetivo?",
    options: [
      { icon: Target, label: "Ganhar massa muscular", desc: "Quero ficar mais forte e definido" },
      { icon: Flame, label: "Perder gordura", desc: "Quero emagrecer com saúde" },
      { icon: Moon, label: "Melhorar saúde mental", desc: "Foco em bem-estar e equilíbrio" },
      { icon: Brain, label: "Performance geral", desc: "Quero ser produtivo em tudo" },
    ],
  },
  {
    title: "Como é sua rotina de exercícios?",
    options: [
      { icon: Target, label: "Não pratico", desc: "Preciso começar do zero" },
      { icon: Flame, label: "1-2x por semana", desc: "Treino de vez em quando" },
      { icon: Moon, label: "3-4x por semana", desc: "Tenho uma rotina razoável" },
      { icon: Brain, label: "5+ por semana", desc: "Sou muito ativo" },
    ],
  },
  {
    title: "Como está sua alimentação?",
    options: [
      { icon: Target, label: "Desorganizada", desc: "Como o que aparece" },
      { icon: Flame, label: "Regular", desc: "Tento comer bem às vezes" },
      { icon: Moon, label: "Boa", desc: "Sigo uma dieta na maioria dos dias" },
      { icon: Brain, label: "Excelente", desc: "Tenho controle total" },
    ],
  },
  {
    title: "Como você dorme?",
    options: [
      { icon: Moon, label: "Menos de 5h", desc: "Durmo muito pouco" },
      { icon: Moon, label: "5-6h", desc: "Poderia dormir mais" },
      { icon: Moon, label: "7-8h", desc: "Durmo bem" },
      { icon: Moon, label: "8h+", desc: "Durmo muito bem" },
    ],
  },
];

interface QuestionnaireSectionProps {
  onComplete: () => void;
}

const QuestionnaireSection = ({ onComplete }: QuestionnaireSectionProps) => {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);

  const progress = ((currentQ + 1) / (questions.length + 1)) * 100;
  const question = questions[currentQ];

  const handleNext = () => {
    if (selected === null) return;
    if (currentQ < questions.length - 1) {
      setCurrentQ((q) => q + 1);
      setSelected(null);
    } else {
      onComplete();
    }
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-4 py-20">
      {/* Progress bar */}
      <div className="w-full max-w-lg mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="font-terminal text-xs text-muted-foreground">
            Pergunta {currentQ + 1} de {questions.length + 1}
          </span>
          <span className="font-terminal text-xs text-primary">{Math.round(progress)}%</span>
        </div>
        <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-primary rounded-full"
            style={{ boxShadow: "0 0 10px hsl(130 100% 50% / 0.5)" }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Question */}
      <motion.h2
        key={currentQ}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-gaming text-xl md:text-2xl text-foreground text-center mb-8 tracking-wide"
      >
        {question.title}
      </motion.h2>

      {/* Options */}
      <div className="w-full max-w-lg space-y-3">
        {question.options.map((opt, i) => {
          const Icon = opt.icon;
          const isSelected = selected === i;
          return (
            <motion.button
              key={`${currentQ}-${i}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelected(i)}
              className={`w-full flex items-center gap-4 p-4 rounded-lg border transition-all text-left ${
                isSelected
                  ? "border-primary/80 bg-primary/10 neon-glow"
                  : "border-border hover:border-primary/30 bg-card"
              }`}
            >
              <div className={`p-2 rounded-lg ${isSelected ? "bg-primary/20" : "bg-muted"}`}>
                <Icon className={`w-5 h-5 ${isSelected ? "text-primary" : "text-muted-foreground"}`} />
              </div>
              <div>
                <p className={`font-medium text-sm ${isSelected ? "text-primary" : "text-foreground"}`}>
                  {opt.label}
                </p>
                <p className="text-xs text-muted-foreground">{opt.desc}</p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Next button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: selected !== null ? 1 : 0.3 }}
        onClick={handleNext}
        disabled={selected === null}
        className="relative group w-full max-w-lg mt-8"
      >
        <div className={`absolute -inset-1 bg-primary/20 rounded-lg blur-md ${selected !== null ? "animate-pulse-neon" : ""}`} />
        <div className="relative flex items-center justify-center gap-3 w-full py-4 bg-primary/10 border border-primary/50 rounded-lg font-gaming text-sm text-primary tracking-wider hover:bg-primary/20 transition-all">
          PRÓXIMO PASSO
          <ArrowRight className="w-4 h-4" />
        </div>
      </motion.button>
    </section>
  );
};

export default QuestionnaireSection;
