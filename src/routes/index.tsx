import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import bgHero from "@/assets/bg-hero.jpg";
import patternImg from "@/assets/pattern.jpg";
import drRenato from "@/assets/dr-renato.jpg";

export const Route = createFileRoute("/")({ component: PresentationPage });

/* ---------- Animation primitives ---------- */
const slideVariants: Variants = {
  enter: { opacity: 0, scale: 1.02, filter: "blur(8px)" },
  center: { opacity: 1, scale: 1, filter: "blur(0px)", transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, scale: 0.99, filter: "blur(6px)", transition: { duration: 0.5, ease: [0.4, 0, 0.6, 1] } },
};

const stagger: Variants = {
  center: { transition: { staggerChildren: 0.08, delayChildren: 0.25 } },
};
const rise: Variants = {
  enter: { opacity: 0, y: 24 },
  center: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

/* ---------- Reusable bits ---------- */
function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      variants={rise}
      className="flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.4em] text-primary/80"
    >
      <span className="h-px w-10 bg-primary/60" />
      {children}
    </motion.div>
  );
}

function SlideShell({
  children,
  bg,
  portrait,
}: {
  children: React.ReactNode;
  bg?: string;
  portrait?: boolean;
}) {
  return (
    <motion.section
      variants={slideVariants}
      initial="enter"
      animate="center"
      exit="exit"
      className="absolute inset-0 grain overflow-hidden"
    >
      {bg && (
        <div className="absolute inset-0">
          <img src={bg} alt="" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background/85 to-background" />
        </div>
      )}
      {portrait && (
        <div className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-[55%] md:block">
          <img
            src={drRenato}
            alt=""
            className="h-full w-full object-cover object-right opacity-[0.12]"
            style={{
              maskImage:
                "linear-gradient(to left, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 95%)",
              WebkitMaskImage:
                "linear-gradient(to left, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 95%)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-background/30 to-background" />
        </div>
      )}
      <motion.div
        variants={stagger}
        className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col px-12 py-14 md:px-20 md:py-20"
      >
        {children}
      </motion.div>
    </motion.section>
  );
}

/* ---------- Slides ---------- */
const PILLARS = [
  "Planejamento estratégico",
  "Conversão de pacientes",
  "Fluxo digital",
  "Posicionamento premium",
  "Escalabilidade clínica",
  "Crescimento financeiro",
];

function Slide1() {
  return (
    <SlideShell bg={bgHero}>
      <motion.div variants={rise} className="flex items-center justify-between">
        <span className="font-serif text-sm italic tracking-wide text-primary">Instituto Mazon &amp; Bigliazzi</span>
        <span className="text-[0.65rem] uppercase tracking-[0.4em] text-muted-foreground">01 / 05 — O Curso</span>
      </motion.div>

      <div className="mt-24 flex-1">
        <Eyebrow>Formação Premium</Eyebrow>
        <motion.h1
          variants={rise}
          className="mt-8 font-serif text-[5.5rem] font-light leading-[0.95] tracking-tight md:text-[7rem]"
        >
          Invisalign<br />
          <span className="text-gold-gradient italic">&amp; Fluxo Digital</span>
        </motion.h1>
        <motion.p variants={rise} className="mt-10 max-w-2xl text-lg font-light leading-relaxed text-muted-foreground">
          Com Dr. Renato — uma formação para ortodontistas que decidem
          construir uma operação clínica previsível, lucrativa e desejada.
        </motion.p>

        <motion.div variants={rise} className="mt-16 grid grid-cols-2 gap-x-10 gap-y-4 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <div key={p} className="flex items-baseline gap-4 border-l border-primary/30 pl-5">
              <span className="font-serif text-xs italic text-primary">0{i + 1}</span>
              <span className="text-sm font-light tracking-wide text-foreground/90">{p}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.blockquote
        variants={rise}
        className="mt-12 max-w-3xl border-l-2 border-primary/60 pl-6 font-serif text-xl italic text-foreground/90"
      >
        "Não ensinamos apenas técnica — ensinamos a construir clínicas escaláveis."
      </motion.blockquote>
    </SlideShell>
  );
}

const TIERS = [
  { name: "Bronze", note: "Entrada" },
  { name: "Silver", note: "Crescimento" },
  { name: "Gold", note: "Consolidação" },
  { name: "Gold II", note: "Performance" },
  { name: "Platinum", note: "Autoridade" },
  { name: "Platinum Elite", note: "Excelência" },
  { name: "Diamond", note: "Estratégia plena" },
  { name: "Diamond Elite", note: "Topo da pirâmide" },
];

function Slide2() {
  return (
    <SlideShell>
      <motion.div variants={rise} className="flex items-center justify-between">
        <Eyebrow>Posicionamento Invisalign</Eyebrow>
        <span className="text-[0.65rem] uppercase tracking-[0.4em] text-muted-foreground">02 / 05</span>
      </motion.div>

      <motion.h2 variants={rise} className="mt-10 max-w-4xl font-serif text-6xl font-light leading-tight">
        A pirâmide de <span className="italic text-gold-gradient">tiers</span> que define
        sua margem.
      </motion.h2>
      <motion.p variants={rise} className="mt-6 max-w-2xl font-light text-muted-foreground">
        Oito níveis de qualificação. Cada degrau redefine custo, cashback e a forma como
        a Invisalign reconhece o seu consultório.
      </motion.p>

      <motion.div variants={stagger} className="mt-14 grid flex-1 grid-cols-2 gap-3 md:grid-cols-4">
        {TIERS.map((t, i) => {
          const isTop = i >= 6;
          return (
            <motion.div
              key={t.name}
              variants={rise}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-sm border p-6 transition-colors ${
                isTop
                  ? "border-primary/60 bg-primary/[0.06]"
                  : "border-border/60 bg-card/40"
              }`}
              style={{ minHeight: 150 }}
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-xs italic text-primary">0{i + 1}</span>
                {isTop && <span className="text-[0.6rem] uppercase tracking-[0.3em] text-primary">Premium</span>}
              </div>
              <div>
                <h3 className={`font-serif text-2xl font-light ${isTop ? "text-gold-gradient" : ""}`}>
                  {t.name}
                </h3>
                <p className="mt-1 text-xs font-light tracking-wide text-muted-foreground">{t.note}</p>
              </div>
              <div className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-primary transition-transform duration-700 group-hover:scale-x-100" />
            </motion.div>
          );
        })}
      </motion.div>

      <motion.p variants={rise} className="mt-10 max-w-3xl font-serif text-xl italic text-foreground/85">
        "Subir de tier não é vaidade — é a diferença entre vender alinhador e construir
        um ativo financeiro."
      </motion.p>
    </SlideShell>
  );
}

const LEARNS = [
  { t: "Diagnóstico estratégico", d: "Leitura clínica e financeira de cada caso." },
  { t: "Apresentação que converte", d: "Conduzir a consulta como um ritual premium." },
  { t: "Fluxo 100% digital", d: "Do escaneamento ao acompanhamento remoto." },
  { t: "Precificação inteligente", d: "Margem real por tier e por tipo de caso." },
  { t: "Branding clínico", d: "Posicionamento que justifica o ticket." },
  { t: "Escala sustentável", d: "Crescer sem perder controle nem qualidade." },
];

function Slide3() {
  return (
    <SlideShell>
      <div className="grid h-full grid-cols-12 gap-10">
        <motion.div variants={rise} className="col-span-5 relative overflow-hidden rounded-sm">
          <img src={alignerImg} alt="Alinhador Invisalign" className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <p className="font-serif text-sm italic text-primary">— A peça —</p>
            <p className="mt-1 font-serif text-2xl font-light leading-tight">
              Onde a técnica encontra a estratégia.
            </p>
          </div>
        </motion.div>

        <div className="col-span-7 flex flex-col">
          <motion.div variants={rise} className="flex items-center justify-between">
            <Eyebrow>O Diferencial do Aluno</Eyebrow>
            <span className="text-[0.65rem] uppercase tracking-[0.4em] text-muted-foreground">03 / 05</span>
          </motion.div>

          <motion.h2 variants={rise} className="mt-8 font-serif text-5xl font-light leading-tight">
            Não formamos<br />
            <span className="italic text-gold-gradient">operadores de caixa.</span>
          </motion.h2>

          <motion.div variants={stagger} className="mt-10 grid grid-cols-2 gap-x-8 gap-y-7">
            {LEARNS.map((l, i) => (
              <motion.div key={l.t} variants={rise} className="border-t border-primary/25 pt-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-xs italic text-primary">0{i + 1}</span>
                  <h4 className="text-base font-medium tracking-wide text-foreground">{l.t}</h4>
                </div>
                <p className="mt-2 pl-7 text-sm font-light leading-relaxed text-muted-foreground">{l.d}</p>
              </motion.div>
            ))}
          </motion.div>

          <motion.p variants={rise} className="mt-auto pt-10 font-serif text-lg italic text-foreground/85">
            "Cada aluno sai com método — não com truques."
          </motion.p>
        </div>
      </div>
    </SlideShell>
  );
}

const SCENARIOS = [
  {
    label: "Bronze / Silver",
    price: "R$ 8.924",
    points: ["Maior custo por caso", "Sem cashback", "Crescimento gradual"],
    tone: "muted",
  },
  {
    label: "Align Pay",
    price: "R$ 6.500",
    points: ["Redução estratégica do custo", "Melhor fluxo financeiro", "Ainda sem cashback"],
    tone: "muted",
  },
  {
    label: "Diamond",
    price: "≈ 12% cashback",
    points: ["Maior vantagem estratégica", "Melhor margem por tratamento", "Escalabilidade financeira"],
    tone: "gold",
  },
];

function Slide4() {
  return (
    <SlideShell bg={patternImg}>
      <motion.div variants={rise} className="flex items-center justify-between">
        <Eyebrow>Cenário Real — Q3 2026</Eyebrow>
        <span className="text-[0.65rem] uppercase tracking-[0.4em] text-muted-foreground">04 / 05</span>
      </motion.div>

      <motion.h2 variants={rise} className="mt-8 max-w-4xl font-serif text-5xl font-light leading-tight md:text-6xl">
        Estratégia transforma<br />
        <span className="italic text-gold-gradient">custo em margem.</span>
      </motion.h2>

      <motion.div variants={stagger} className="mt-14 grid flex-1 grid-cols-1 gap-6 md:grid-cols-3">
        {SCENARIOS.map((s) => {
          const gold = s.tone === "gold";
          return (
            <motion.div
              key={s.label}
              variants={rise}
              className={`relative flex flex-col rounded-sm border p-8 transition-all ${
                gold ? "border-primary/60 bg-primary/[0.07]" : "border-border/50 bg-card/30"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[0.65rem] uppercase tracking-[0.35em] text-muted-foreground">
                  {gold ? "Topo" : "Cenário"}
                </span>
                {gold && <span className="text-[0.65rem] uppercase tracking-[0.35em] text-primary">Recomendado</span>}
              </div>

              <h3 className={`mt-6 font-serif text-3xl font-light ${gold ? "text-gold-gradient" : ""}`}>
                {s.label}
              </h3>
              <div className="my-6 gold-rule" />
              <p className={`font-serif text-4xl font-light ${gold ? "text-primary" : "text-foreground"}`}>
                {s.price}
              </p>
              <p className="mt-1 text-xs font-light tracking-wide text-muted-foreground">
                {gold ? "Margem otimizada" : "Custo médio por caso"}
              </p>

              <ul className="mt-8 space-y-3">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm font-light text-foreground/85">
                    <span className={`mt-2 h-px w-4 ${gold ? "bg-primary" : "bg-muted-foreground/60"}`} />
                    {p}
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </motion.div>
    </SlideShell>
  );
}

function Slide5() {
  return (
    <SlideShell bg={bgHero}>
      <motion.div variants={rise} className="flex items-center justify-between">
        <span className="font-serif text-sm italic text-primary">Instituto Mazon &amp; Bigliazzi</span>
        <span className="text-[0.65rem] uppercase tracking-[0.4em] text-muted-foreground">05 / 05 — Encerramento</span>
      </motion.div>

      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <Eyebrow>Fechamento</Eyebrow>
        <motion.blockquote
          variants={rise}
          className="mt-12 max-w-5xl font-serif text-5xl font-light leading-[1.1] md:text-7xl"
        >
          "Quem domina estratégia<br />
          não apenas vende alinhadores —<br />
          <span className="italic text-gold-gradient">constrói crescimento previsível.</span>"
        </motion.blockquote>

        <motion.div variants={rise} className="mt-16 flex flex-col items-center gap-3">
          <div className="h-px w-24 bg-primary/60" />
          <p className="font-serif text-lg italic text-foreground/80">Dr. Renato</p>
          <p className="text-[0.7rem] uppercase tracking-[0.4em] text-muted-foreground">
            Instituto Mazon &amp; Bigliazzi · Invisalign &amp; Fluxo Digital
          </p>
        </motion.div>
      </div>
    </SlideShell>
  );
}

const SLIDES = [Slide1, Slide2, Slide3, Slide4, Slide5];
const TITLES = ["O Curso", "Tiers Invisalign", "Diferencial", "Cenário Real", "Encerramento"];

/* ---------- Page ---------- */
function PresentationPage() {
  const [i, setI] = useState(0);
  const total = SLIDES.length;

  const next = useCallback(() => setI((v) => Math.min(v + 1, total - 1)), [total]);
  const prev = useCallback(() => setI((v) => Math.max(v - 1, 0)), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") { e.preventDefault(); next(); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); prev(); }
      else if (/^[1-5]$/.test(e.key)) setI(Number(e.key) - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const Current = SLIDES[i];

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-background text-foreground">
      {/* Slide stage */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <div key={i} className="absolute inset-0">
            <Current />
          </div>
        </AnimatePresence>
      </div>

      {/* Top frame */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between px-8 py-5">
        <div className="flex items-center gap-3 text-[0.65rem] uppercase tracking-[0.4em] text-foreground/60">
          <span className="h-px w-8 bg-primary/60" />
          IM &amp; B
        </div>
        <div className="font-serif text-xs italic text-foreground/60">{TITLES[i]}</div>
      </div>

      {/* Bottom controls */}
      <div className="absolute inset-x-0 bottom-0 z-30 flex items-center justify-between px-8 py-6">
        <button
          onClick={prev}
          disabled={i === 0}
          className="group flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.35em] text-foreground/70 transition hover:text-primary disabled:opacity-25"
        >
          <span className="h-px w-8 bg-current transition-all group-hover:w-12" />
          Anterior
        </button>

        <div className="flex items-center gap-2">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-px transition-all duration-500 ${
                idx === i ? "w-10 bg-primary" : "w-5 bg-foreground/30 hover:bg-foreground/60"
              }`}
            />
          ))}
        </div>

        <button
          onClick={next}
          disabled={i === total - 1}
          className="group flex items-center gap-3 text-[0.7rem] uppercase tracking-[0.35em] text-foreground/70 transition hover:text-primary disabled:opacity-25"
        >
          Próximo
          <span className="h-px w-8 bg-current transition-all group-hover:w-12" />
        </button>
      </div>
    </main>
  );
}
