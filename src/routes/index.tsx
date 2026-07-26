import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { Calendar, Clock, MapPin, Heart, Sparkles, Mail } from "lucide-react";
import bgImage from "@/assets/watercolor-bg.jpg";
import cornerFloral from "@/assets/floral-corner.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dani · 22 anos — Convite" },
      {
        name: "description",
        content:
          "Convite para o aniversário de 22 anos da Dani — 06 de agosto, 19h30, Pizzaria Dom Marino, Presidente Prudente.",
      },
      { property: "og:title", content: "Dani · 22 anos — Convite" },
      {
        property: "og:description",
        content: "06 de agosto, 19h30 · Pizzaria Dom Marino · Presidente Prudente - SP",
      },
    ],
  }),
  component: Index,
});

const EVENT_DATE = new Date("2026-08-06T19:30:00-03:00");
const FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSc3NTfpSQ1Gia_Ck3ZoN0_DW2TE21Eb6fGZzaEcmdvaqZVQqw/viewform";
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("Pizzaria Dom Marino Presidente Prudente");

function useCountdown(target: Date) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  if (now === null) return null;
  const diff = Math.max(0, target.getTime() - now);
  return {
    dias: Math.floor(diff / 86400000),
    horas: Math.floor((diff / 3600000) % 24),
    minutos: Math.floor((diff / 60000) % 60),
    segundos: Math.floor((diff / 1000) % 60),
  };
}

function Reveal({
  children,
  delay = 0,
  active,
}: {
  children: React.ReactNode;
  delay?: number;
  active: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!active) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [active]);
  return (
    <div ref={ref} className="inv-reveal" style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function Particles() {
  const particles = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: (i * 37) % 100,
        size: 2 + ((i * 7) % 7),
        duration: 16 + ((i * 5) % 20),
        delay: (i * 1.3) % 22,
        drift: ((i % 5) - 2) * 45,
      })),
    [],
  );
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      {particles.map((p) => (
        <span
          key={p.id}
          className="inv-particle"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            ["--drift" as string]: `${p.drift}px`,
          }}
        />
      ))}
    </div>
  );
}

const CORNERS = [
  { pos: { top: "-2%", left: "-4%" }, transform: "rotate(180deg)", delay: "0s" },
  { pos: { top: "-2%", right: "-4%" }, transform: "scaleX(-1) rotate(180deg)", delay: "1.4s" },
  { pos: { bottom: "-3%", left: "-5%" }, transform: "scaleX(-1)", delay: "2.6s" },
  { pos: { bottom: "-3%", right: "-5%" }, transform: "none", delay: "3.8s" },
];

function FloralCorners() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      {CORNERS.map((c, i) => (
        <img
          key={i}
          src={cornerFloral}
          alt=""
          loading="lazy"
          width={1024}
          height={1024}
          className="inv-corner"
          style={{
            ...c.pos,
            ["--corner-transform" as string]: c.transform,
            animationDelay: c.delay,
          }}
        />
      ))}
    </div>
  );
}

function fireConfetti() {
  const colors = ["#e79db1", "#f6c9d5", "#d9b26a", "#f3e3b3", "#ffffff", "#c9819a", "#b8894a"];
  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  document.body.appendChild(layer);
  for (let i = 0; i < 140; i++) {
    const piece = document.createElement("span");
    piece.className = "inv-confetti-piece";
    const w = 5 + Math.random() * 7;
    const h = w * (1.2 + Math.random() * 1.6);
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.width = `${w}px`;
    piece.style.height = `${h}px`;
    piece.style.background = colors[i % colors.length];
    piece.style.opacity = `${0.7 + Math.random() * 0.3}`;
    piece.style.animationDuration = `${1.8 + Math.random() * 2}s`;
    piece.style.animationDelay = `${Math.random() * 0.5}s`;
    piece.style.setProperty("--cx", `${(Math.random() - 0.5) * 320}px`);
    piece.style.setProperty("--cr", `${540 + Math.random() * 1200}deg`);
    if (i % 4 === 0) piece.style.borderRadius = "9999px";
    if (i % 5 === 0) piece.style.boxShadow = "0 0 6px rgba(217,178,106,0.7)";
    layer.appendChild(piece);
  }
  setTimeout(() => layer.remove(), 4200);
}

function InfoRow({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Calendar;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="group grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 text-left">
      <span className="mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-gold/60 bg-white/60 shadow-[0_6px_18px_-10px_rgba(180,110,130,0.7)] transition-transform duration-500 group-hover:scale-110">
        <Icon className="h-[18px] w-[18px] text-rose" strokeWidth={1.25} />
      </span>
      <div className="min-w-0">
        <p className="font-body text-[0.66rem] uppercase tracking-[0.34em] text-muted-foreground">
          {label}
        </p>
        <div className="mt-1 font-display text-lg leading-snug text-foreground sm:text-xl">
          {children}
        </div>
      </div>
    </div>
  );
}

function Index() {
  const countdown = useCountdown(EVENT_DATE);
  const [opened, setOpened] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  const handleOpen = () => {
    setLeaving(true);
    setTimeout(() => setOpened(true), 700);
  };

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div
        aria-hidden
        className="fixed inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      <div
        aria-hidden
        className="fixed inset-0 bg-gradient-to-b from-white/55 via-white/35 to-white/60"
      />
      <FloralCorners />
      <Particles />

      {!opened && (
        <section className={`inv-veil ${leaving ? "is-leaving" : ""}`}>
          <div className="inv-card-premium w-full max-w-md rounded-[2rem] px-8 py-14 text-center">
            <span className="inv-seal mx-auto grid h-16 w-16 place-items-center rounded-full border border-gold/70 bg-white/70">
              <Mail className="h-6 w-6 text-rose" strokeWidth={1.2} />
            </span>
            <div className="inv-gold-rule mx-auto mt-8 w-28" />
            <h1 className="mt-6 font-display text-3xl font-light leading-tight tracking-wide text-foreground sm:text-4xl">
              Você recebeu um
              <span className="inv-shimmer-text block font-script text-5xl leading-tight sm:text-6xl">
                convite especial
              </span>
            </h1>
            <div className="inv-gold-rule mx-auto mt-6 w-20" />
            <button
              onClick={handleOpen}
              className="inv-btn inv-btn-rose inv-btn-premium mt-10 w-full rounded-full px-8 py-4 font-body text-sm uppercase tracking-[0.28em]"
            >
              Abrir convite
            </button>
            <p className="mt-6 flex items-center justify-center gap-2 font-body text-[0.62rem] uppercase tracking-[0.35em] text-muted-foreground">
              <Sparkles className="h-3 w-3 text-gold" strokeWidth={1.4} />
              Toque para revelar
            </p>
          </div>
        </section>
      )}

      {opened && (
        <div className="relative mx-auto flex min-h-screen w-full max-w-2xl items-center justify-center px-4 py-12 sm:px-6 sm:py-20">
          <article className="inv-card-premium inv-open-in w-full rounded-[2.25rem] px-6 py-12 text-center sm:px-12 sm:py-16">
            <Reveal active={opened}>
              <p className="font-body text-[0.62rem] uppercase tracking-[0.5em] text-muted-foreground">
                Convite
              </p>
              <h1 className="inv-shimmer-text mt-4 font-script text-6xl leading-normal sm:text-7xl py-4 px-2">
                Dani
              </h1>
              <p className="mt-3 font-display text-3xl font-light tracking-[0.22em] text-foreground sm:text-4xl">
                22 anos
              </p>
              <div className="mt-7 flex items-center justify-center gap-3">
                <span className="inv-gold-rule w-16" />
                <Sparkles className="h-3.5 w-3.5 text-gold" strokeWidth={1.3} />
                <span className="inv-gold-rule w-16" />
              </div>
            </Reveal>

            <Reveal active={opened} delay={80}>
              <p className="mx-auto mt-8 max-w-md font-display text-lg font-light italic leading-relaxed text-muted-foreground sm:text-xl">
                Com muita alegria quero celebrar mais um ano da minha vida ao lado das pessoas que
                amo.
                <br />
                <br />
                Será um prazer compartilhar esse momento especial com você.
              </p>
            </Reveal>

            <Reveal active={opened} delay={120}>
              <div className="mx-auto mt-10 flex max-w-sm flex-col gap-6">
                <InfoRow icon={Calendar} label="Data">
                  06 de Agosto
                  <span className="block font-body text-sm text-muted-foreground">
                    (Quinta-feira)
                  </span>
                </InfoRow>
                <InfoRow icon={Clock} label="Horário">
                  19h30
                </InfoRow>
                <InfoRow icon={MapPin} label="Local">
                  Pizzaria Dom Marino
                  <span className="mt-1 block font-body text-sm leading-relaxed text-muted-foreground">
                    Av. Cel. José Soares Marcondes, 3212
                    <br />
                    Jardim Bongiovani
                    <br />
                    Presidente Prudente - SP
                  </span>
                </InfoRow>
              </div>
            </Reveal>

            <Reveal active={opened} delay={120}>
              <div className="mt-10 flex flex-col gap-4">
                <a
                  href={FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    e.preventDefault();
                    fireConfetti();
                    setTimeout(() => window.open(FORM_URL, "_blank", "noopener,noreferrer"), 850);
                  }}
                  className="inv-btn inv-btn-rose inv-btn-premium block rounded-full px-8 py-4 font-body text-sm uppercase tracking-[0.26em]"
                >
                  Confirmar presença
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inv-btn inv-btn-gold block rounded-full px-8 py-4 font-body text-sm uppercase tracking-[0.26em]"
                >
                  Como chegar
                </a>
              </div>
            </Reveal>

            <Reveal active={opened} delay={100}>
              <div className="mt-12 flex items-center justify-center gap-4">
                <Heart className="inv-heart h-4 w-4 shrink-0 fill-gold text-gold" />
                <p className="font-display text-base italic text-muted-foreground sm:text-lg">
                  Mal posso esperar para celebrar esse momento com você.
                </p>
                <Heart className="inv-heart h-4 w-4 shrink-0 fill-gold text-gold" />
              </div>
            </Reveal>
          </article>
        </div>
      )}
    </main>
  );
}
