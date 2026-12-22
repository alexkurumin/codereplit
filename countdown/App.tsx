import { useEffect, useRef, useState } from "react";
import { Pause, Play, Radio, TimerReset } from "lucide-react";
import burgerUrl from "container:///mnt/data/src/assets/382e763f8af3c700-food_burger_cutout.png?width=384";
import pizzaUrl from "container:///mnt/data/src/assets/e2f41c26e47eb8c9-food_pizza_cutout.png?width=384";
import icecreamUrl from "container:///mnt/data/src/assets/609b988dacef21b4-food_icecream_cutout.png?width=384";
import cakeUrl from "container:///mnt/data/src/assets/43119c0b69844cba-food_cake_cutout.png?width=384";
import fruitsUrl from "container:///mnt/data/src/assets/605a17385e6f051b-food_fruits_cutout.png?width=384";
import donutUrl from "container:///mnt/data/src/assets/057dd3c0c0f956b1-food_donut_cutout.png?width=384";
import sushiUrl from "container:///mnt/data/src/assets/5947a10556a29bf7-food_sushi_cutout.png?width=384";
import friesUrl from "container:///mnt/data/src/assets/8e360cfd25e23541-food_fries_cutout.png?width=384";

// 31 dez 2026, 00:00:01 em America/Recife (UTC-3) = 03:00:01 UTC
const TARGET = Date.UTC(2026, 11, 31, 3, 0, 1);
const YEAR_START = Date.UTC(2026, 0, 1, 3, 0, 0);

type Food = {
  id: string;
  name: string;
  phrase: string;
  src: string;
  alt: string;
  posClass: string;
  depth: number;
  delay: string;
  duration: string;
  accent: string;
};

const FOODS: Food[] = [
  { id: "burger", name: "Hambúrguer", phrase: "Capitão da contagem, de olho em cada segundo.", src: burgerUrl, alt: "Hambúrguer em desenho 3D estilo Disney", posClass: "food-burger", depth: 14, delay: "0s", duration: "5.2s", accent: "#fbbf24" },
  { id: "pizza", name: "Pizza", phrase: "Fatia oficial das comemorações de fim de ano.", src: pizzaUrl, alt: "Fatia de pizza em desenho 3D estilo Disney", posClass: "food-pizza", depth: 18, delay: "0.7s", duration: "5.8s", accent: "#fb7185" },
  { id: "sushi", name: "Sushi & Lámen", phrase: "Precisão oriental para não perder nenhum instante.", src: sushiUrl, alt: "Sushi e lámen em desenho 3D estilo Disney", posClass: "food-sushi", depth: 10, delay: "1.3s", duration: "4.8s", accent: "#22d3ee" },
  { id: "icecream", name: "Sorvete", phrase: "Geladinho, contando os dias até a virada.", src: icecreamUrl, alt: "Casquinha de sorvete em desenho 3D estilo Disney", posClass: "food-icecream", depth: 20, delay: "0.4s", duration: "5.5s", accent: "#f9a8d4" },
  { id: "cake", name: "Bolo de Morango", phrase: "Guardando a fatia da meia-noite de 31 de dezembro.", src: cakeUrl, alt: "Fatia de bolo de morango em desenho 3D estilo Disney", posClass: "food-cake", depth: 16, delay: "1s", duration: "6.1s", accent: "#f472b6" },
  { id: "fruits", name: "Abacate & Maçã", phrase: "A dupla saudável equilibrando tanta festa.", src: fruitsUrl, alt: "Abacate e maçã em desenho 3D estilo Disney", posClass: "food-fruits", depth: 12, delay: "0.9s", duration: "5.4s", accent: "#a3e635" },
  { id: "donut", name: "Donut", phrase: "Girando em órbita ao redor do relógio.", src: donutUrl, alt: "Donut em desenho 3D estilo Disney", posClass: "food-donut", depth: 19, delay: "1.6s", duration: "4.9s", accent: "#a78bfa" },
  { id: "fries", name: "Fritas & Refrigerante", phrase: "Combustível oficial da espera até 2027.", src: friesUrl, alt: "Batata frita e refrigerante em desenho 3D estilo Disney", posClass: "food-fries", depth: 11, delay: "0.2s", duration: "5.7s", accent: "#facc15" },
];

function pad(n: number, len = 2) {
  return String(n).padStart(len, "0");
}

export default function App() {
  const [now, setNow] = useState(() => Date.now());
  const [activeId, setActiveId] = useState<string | null>(null);
  const [popKey, setPopKey] = useState(0);
  const [motionOn, setMotionOn] = useState(true);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 47);
    return () => window.clearInterval(t);
  }, []);

  const diff = Math.max(0, TARGET - now);
  const finished = diff <= 0;
  const days = Math.floor(diff / 86_400_000);
  const hours = Math.floor((diff % 86_400_000) / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1000);
  const centis = Math.floor((diff % 1000) / 10);
  const yearPct = Math.min(100, Math.max(0, ((now - YEAR_START) / (TARGET - YEAR_START)) * 100));

  const active = FOODS.find((f) => f.id === activeId) ?? null;

  const units = [
    { value: pad(days, days >= 100 ? 3 : 2), label: "dias" },
    { value: pad(hours), label: "horas" },
    { value: pad(minutes), label: "minutos" },
    { value: pad(seconds), label: "segundos" },
  ];

  function handlePointerMove(e: React.PointerEvent) {
    if (rafRef.current) return;
    const { clientX, clientY } = e;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      setParallax({
        x: clientX / window.innerWidth - 0.5,
        y: clientY / window.innerHeight - 0.5,
      });
    });
  }

  return (
    <div
      data-safe-area-inset-root
      className={`tech-bg relative min-h-dvh overflow-x-clip ${motionOn ? "" : "motion-off"}`}
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }}
      onPointerMove={handlePointerMove}
    >
      <div className="tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Orbit rings behind the countdown */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
        <div
          className="ring-spin rounded-full border border-dashed"
          style={{ width: "min(92vmin, 860px)", height: "min(92vmin, 860px)", borderColor: "rgba(103,232,249,0.22)" }}
        />
      </div>
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
        <div
          className="ring-spin-rev rounded-full border"
          style={{ width: "min(74vmin, 680px)", height: "min(74vmin, 680px)", borderColor: "rgba(244,114,182,0.16)" }}
        >
          <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--magenta)] shadow-[0_0_12px_var(--magenta)]" />
          <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-[var(--cyan)] shadow-[0_0_12px_var(--cyan)]" />
        </div>
      </div>

      {/* Floating foods around the countdown */}
      {FOODS.map((food) => {
        const isActive = food.id === activeId;
        return (
          <div
            key={food.id}
            className={`food ${food.posClass}`}
            style={{
              transform: `translate(${(-parallax.x * food.depth).toFixed(1)}px, ${(-parallax.y * food.depth).toFixed(1)}px)`,
              transition: "transform 0.35s ease-out",
            }}
          >
            <button
              type="button"
              aria-label={food.name}
              aria-pressed={isActive}
              onClick={() => {
                setActiveId(food.id);
                setPopKey((k) => k + 1);
              }}
              className="group block w-full cursor-pointer rounded-3xl outline-none focus-visible:ring-2 focus-visible:ring-[var(--cyan)]"
            >
              <span
                className="food-float block"
                style={{ animationDelay: food.delay, animationDuration: food.duration }}
              >
                <img
                  key={isActive ? `pop-${popKey}` : "idle"}
                  src={food.src}
                  alt={food.alt}
                  draggable={false}
                  className={`w-full select-none drop-shadow-[0_18px_28px_rgba(0,0,0,0.55)] transition-transform duration-300 group-hover:scale-110 ${isActive ? "food-pop" : ""}`}
                />
              </span>
              <span
                className="font-display mx-auto -mt-1 block w-fit max-w-full rounded-full border px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] backdrop-blur-sm transition-colors sm:text-[10px]"
                style={{
                  color: isActive ? "#05071a" : food.accent,
                  background: isActive ? food.accent : "rgba(5,7,26,0.62)",
                  borderColor: food.accent,
                  boxShadow: isActive ? `0 0 18px ${food.accent}` : "none",
                }}
              >
                {food.name}
              </span>
            </button>
          </div>
        );
      })}

      <div className="relative z-10 flex min-h-[calc(100dvh-var(--safe-area-inset-top))] flex-col">
        {/* HUD header */}
        <header className="flex flex-wrap items-center justify-between gap-2 px-4 pt-4 sm:px-8 sm:pt-6">
          <span className="font-display inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[rgba(5,7,26,0.55)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--cyan)] backdrop-blur-sm sm:text-xs">
            <span className="live-dot h-2 w-2 rounded-full bg-[var(--lime)] shadow-[0_0_10px_var(--lime)]" />
            Contagem ao vivo
          </span>
          <span className="font-display hidden items-center gap-2 rounded-full border border-[var(--line)] bg-[rgba(5,7,26,0.55)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--muted)] backdrop-blur-sm sm:inline-flex sm:text-xs">
            <Radio size={13} className="text-[var(--magenta)]" />
            Alvo · 31.12.2026 — 00:00:01
          </span>
          <button
            type="button"
            onClick={() => setMotionOn((v) => !v)}
            aria-pressed={!motionOn}
            className="font-display inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--line)] bg-[rgba(5,7,26,0.55)] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--ink)] backdrop-blur-sm transition-colors hover:border-[var(--cyan)] hover:text-[var(--cyan)] sm:text-xs"
          >
            {motionOn ? <Pause size={13} /> : <Play size={13} />}
            {motionOn ? "Pausar órbita" : "Retomar órbita"}
          </button>
        </header>

        {/* Center countdown */}
        <main className="flex flex-1 flex-col items-center justify-center px-4 py-10 sm:py-6">
          <h1 className="font-display text-center text-[clamp(1.45rem,5.2vw,3rem)] font-black uppercase leading-tight tracking-[0.08em]">
            Contagem{" "}
            <span className="bg-gradient-to-r from-[var(--cyan)] via-[var(--violet)] to-[var(--magenta)] bg-clip-text text-transparent">
              regressiva
            </span>
          </h1>
          <p className="mt-2 text-center text-sm text-[var(--muted)] sm:text-base">
            para <strong className="text-[var(--ink)]">31 de dezembro de 2026</strong>, às{" "}
            <strong className="text-[var(--ink)]">00:00:01</strong> · horário de Recife
          </p>

          <section
            aria-label="Tempo restante"
            className="relative mt-7 w-[min(880px,94vw)] overflow-hidden rounded-[1.75rem] border border-[var(--line)] bg-[var(--surface)] px-4 py-6 shadow-[0_0_60px_rgba(34,211,238,0.14),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-md sm:px-8 sm:py-8"
          >
            {/* corner brackets */}
            <span aria-hidden="true" className="absolute left-3 top-3 h-5 w-5 border-l-2 border-t-2 border-[var(--cyan)]" />
            <span aria-hidden="true" className="absolute right-3 top-3 h-5 w-5 border-r-2 border-t-2 border-[var(--cyan)]" />
            <span aria-hidden="true" className="absolute bottom-3 left-3 h-5 w-5 border-b-2 border-l-2 border-[var(--magenta)]" />
            <span aria-hidden="true" className="absolute bottom-3 right-3 h-5 w-5 border-b-2 border-r-2 border-[var(--magenta)]" />
            {/* scanline */}
            <span
              aria-hidden="true"
              className="scanline pointer-events-none absolute left-0 top-0 h-10 w-full bg-gradient-to-b from-transparent via-[rgba(103,232,249,0.10)] to-transparent"
            />

            {finished ? (
              <p className="font-display py-6 text-center text-[clamp(1.6rem,6vw,3.2rem)] font-black uppercase tracking-wide text-[var(--lime)]">
                Chegou! 31.12.2026
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-x-2 gap-y-5 sm:grid-cols-4 sm:gap-x-4">
                {units.map((unit, i) => (
                  <div key={unit.label} className="relative text-center">
                    <div
                      className="font-display digit-glow text-[clamp(2.6rem,10vw,5.4rem)] font-black leading-none tabular-nums text-[var(--ink)]"
                      aria-hidden="true"
                    >
                      {unit.value}
                      {unit.label === "segundos" && (
                        <span className="text-[0.38em] font-bold text-[var(--cyan)]">.{pad(centis)}</span>
                      )}
                    </div>
                    <div className="font-display mt-2 text-[10px] font-bold uppercase tracking-[0.34em] text-[var(--cyan)] sm:text-xs">
                      {unit.label}
                    </div>
                    {i < units.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="font-display absolute -right-2 top-1 hidden text-4xl font-black text-[var(--magenta)] opacity-70 sm:block lg:-right-3"
                      >
                        :
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
            <p className="sr-only" role="timer">
              Faltam {days} dias, {hours} horas, {minutes} minutos e {seconds} segundos.
            </p>

            {/* Year progress */}
            <div className="mt-7">
              <div className="font-display flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.24em] text-[var(--muted)] sm:text-[11px]">
                <span className="inline-flex items-center gap-1.5">
                  <TimerReset size={13} className="text-[var(--cyan)]" />
                  Ano de 2026 decorrido
                </span>
                <span className="tabular-nums text-[var(--ink)]">{yearPct.toFixed(2).replace(".", ",")}%</span>
              </div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full border border-[var(--line)] bg-[rgba(5,7,26,0.7)]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[var(--cyan)] via-[var(--violet)] to-[var(--magenta)] shadow-[0_0_14px_rgba(167,139,250,0.8)]"
                  style={{ width: `${yearPct}%` }}
                />
              </div>
            </div>

            {/* Food readout */}
            <div
              aria-live="polite"
              className="mt-6 flex min-h-[3.25rem] items-center justify-center rounded-2xl border border-dashed px-4 py-2.5 text-center transition-colors"
              style={{ borderColor: active ? active.accent : "var(--line)" }}
            >
              {active ? (
                <p className="text-sm sm:text-base">
                  <strong className="font-display uppercase tracking-wider" style={{ color: active.accent }}>
                    {active.name}
                  </strong>{" "}
                  <span className="text-[var(--muted)]">— {active.phrase}</span>
                </p>
              ) : (
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.28em] text-[var(--muted)] sm:text-xs">
                  Selecione um alimento em órbita
                </p>
              )}
            </div>
          </section>
        </main>

        <footer className="px-4 pb-5 text-center sm:pb-7">
          <p className="font-display text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--muted)] sm:text-[11px]">
            Sistema Food·Tech <span className="text-[var(--magenta)]">//</span> sincronizado com o relógio do seu aparelho
          </p>
        </footer>
      </div>
    </div>
  );
}
