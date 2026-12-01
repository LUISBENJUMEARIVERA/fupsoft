import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import g1 from "../assets/galeria-1.jpg";
import g2 from "../assets/galeria-2.jpg";
import g3 from "../assets/galeria-3.jpg";
import g4 from "../assets/galeria-4.jpg";
import g5 from "../assets/galeria-5.jpg";
import g6 from "../assets/galeria-6.jpg";
import heroVideo from "../assets/hero-popayan.mp4";
import heroPoster from "../assets/hero-poster.jpg";
import cCali from "../assets/ciudad-cali.jpg";
import cBogota from "../assets/ciudad-bogota.jpg";
import cPopayan from "../assets/ciudad-popayan.jpg";

const NAME = "Sin Fronteras Software";
const SLOGAN = "Tu software a medida, sin fronteras.";
const WA = "https://wa.me/573151637846";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${NAME} — Software a medida e IA rentable` },
      { name: "description", content: "Software a medida e inteligencia artificial rentable desde Popayán, Cali y Bogotá para empresas del mundo, en tu idioma." },
      { property: "og:title", content: `${NAME} — ${SLOGAN}` },
      { property: "og:description", content: "Software a medida e IA rentable desde Colombia para el mundo." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const servicios = [
  { t: "Consultoría y hoja de ruta en IA", d: "Revisamos tus procesos, detectamos dónde la IA sí da plata y te entregamos un plan claro, con tiempos y costos.", p: "Desde 500 USD" },
  { t: "Automatización e integración de sistemas (APIs)", d: "Conectamos tus herramientas y eliminamos el trabajo manual repetitivo para que tu equipo se dedique a lo importante.", p: "Desde 1.200 USD" },
  { t: "Desarrollo de software o MVP a medida", d: "Construimos tu producto desde cero, por etapas, con entregas frecuentes y comunicación directa.", p: "Consultar" },
];
const testimonios = [
  { q: "Automatizaron nuestra facturación en tres semanas. Nos ahorramos horas cada día y siempre supimos en qué iba el proyecto.", n: "Carolina M.", r: "Gerente, empresa de logística · Cali" },
  { q: "Necesitábamos un equipo que hablara español e inglés con nuestro equipo en Miami. Fueron claros, rápidos y cumplidos.", n: "Andrés R.", r: "Fundador, startup de salud · Bogotá" },
  { q: "La hoja de ruta en IA nos mostró qué hacer primero y qué no valía la pena. Cero humo, puros resultados.", n: "Giulia B.", r: "Directora de operaciones · Milán" },
];
const fotos = [
  [g1, "Equipo trabajando en la oficina de Popayán"],
  [g2, "Código en pantalla durante un desarrollo"],
  [g3, "Presentación de una hoja de ruta en IA"],
  [g4, "Videollamada con un cliente internacional"],
  [g5, "Diagrama de integración de sistemas"],
  [g6, "Calles blancas de Popayán"],
] as const;

const ciudades = [
  [cPopayan, "Popayán", "Nuestra casa. Aquí nació el equipo y se diseña cada proyecto."],
  [cCali, "Cali", "Cerca de la industria del Valle y sus empresas en crecimiento."],
  [cBogota, "Bogotá", "Junto a fundadores y startups que piensan en grande."],
] as const;
const links = [["nosotros","Nosotros"],["servicios","Servicios"],["ciudades","Ciudades"],["galeria","Galería"],["testimonios","Testimonios"],["contacto","Contacto"]];

function WaButton({ className = "" }: { className?: string }) {
  return (
    <a href={WA} target="_blank" rel="noopener noreferrer"
      className={`inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-primary px-8 text-lg font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition hover:-translate-y-0.5 hover:bg-primary/90 ${className}`}>
      <svg viewBox="0 0 24 24" className="size-6 shrink-0" fill="currentColor" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8 0-1.3.7-2 1-2.3.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.6-.3.3c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.1Z"/></svg>
      Escríbenos por WhatsApp
    </a>
  );
}

function Index() {
  const [open, setOpen] = useState(false);
  const [y, setY] = useState(0);
  const [progress, setProgress] = useState(0);
  const scrolled = y > 40;
  useEffect(() => {
    const on = () => { setY(window.scrollY); const h = document.documentElement.scrollHeight - window.innerHeight; setProgress(h > 0 ? window.scrollY / h : 0); };
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } }), { threshold: 0.12 });
    document.querySelectorAll(".reveal, .reveal-left, .reveal-zoom").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="font-sans text-foreground">
      <div className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-accent" style={{ transform: `scaleX(${progress})` }} />
      <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${scrolled ? "border-b border-night-foreground/10 bg-night/85 backdrop-blur-xl" : "bg-transparent"}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#inicio" className="font-display text-xl font-bold text-night-foreground">Sin Fronteras<span className="text-accent">.</span></a>
          <nav className="hidden gap-7 text-sm text-night-muted lg:flex">
            {links.map(([id,l]) => <a key={id} href={`#${id}`} className="transition hover:text-night-foreground">{l}</a>)}
          </nav>
          <button aria-label={open ? "Cerrar menú" : "Abrir menú"} onClick={() => setOpen(!open)} className="grid size-12 place-items-center rounded-full border border-night-foreground/20 text-night-foreground lg:hidden">
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 top-0 h-0.5 w-5 bg-current transition ${open ? "translate-y-[5px] rotate-45" : ""}`} />
              <span className={`absolute bottom-0 left-0 h-0.5 w-5 bg-current transition ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
        <div className={`overflow-hidden bg-night/95 backdrop-blur-xl transition-all duration-500 lg:hidden ${open ? "max-h-[32rem]" : "max-h-0"}`}>
          <nav className="flex flex-col px-5 pb-6">
            {links.map(([id,l]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="border-b border-night-foreground/10 py-4 font-display text-2xl text-night-foreground">{l}</a>)}
          </nav>
        </div>
      </header>

      <section id="inicio" className="relative isolate flex min-h-svh items-end overflow-hidden bg-night text-night-foreground">
        <video className="absolute inset-0 -z-20 size-full object-cover" src={heroVideo} poster={heroPoster} autoPlay muted loop playsInline style={{ transform: `translateY(${y * 0.3}px) scale(1.1)` }} />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-night via-night/60 to-night/20" />
        <div className="mx-auto w-full max-w-7xl px-5 pb-20 pt-32 md:pb-28">
          <p className="animate-hero-in mb-6 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-night/40 px-4 py-1.5 text-sm text-accent backdrop-blur">
            <span className="size-2 animate-pulse rounded-full bg-accent" /> Popayán · Cali · Bogotá → el mundo
          </p>
          <h1 className="animate-hero-in max-w-5xl text-5xl font-bold leading-[1.02] tracking-tight sm:text-6xl md:text-8xl" style={{ animationDelay: "150ms" }}>
            Tu software a medida, <span className="text-accent">sin fronteras.</span>
          </h1>
          <p className="animate-hero-in mt-6 max-w-2xl text-lg text-night-foreground/85 md:text-xl" style={{ animationDelay: "300ms" }}>
            Creamos software a medida e inteligencia artificial rentable desde Popayán, Cali y Bogotá para empresas del mundo, comunicándonos en tu idioma.
          </p>
          <div className="animate-hero-in mt-10 flex flex-col gap-4 sm:flex-row sm:items-center" style={{ animationDelay: "450ms" }}>
            <WaButton className="w-full sm:w-auto" />
            <a href="#servicios" className="inline-flex min-h-14 items-center justify-center rounded-full border border-night-foreground/30 bg-night/30 px-8 text-lg font-semibold backdrop-blur hover:bg-night-foreground/10">Ver servicios</a>
          </div>
        </div>
      </section>

      <div className="overflow-hidden border-y border-night-foreground/10 bg-night py-5 text-night-muted">
        <div className="animate-marquee flex w-max gap-12 whitespace-nowrap font-display text-xl">
          {[0,1].map((k) => <div key={k} className="flex gap-12">{["Español","English","Português","Italiano","IA rentable","APIs","MVP","Automatización"].map((w) => <span key={w}>{w} <span className="text-accent">✦</span></span>)}</div>)}
        </div>
      </div>

      <section id="nosotros" className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:grid-cols-2 md:items-center">
        <div className="reveal-left">
          <p className="font-semibold text-primary">Quiénes somos</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">Nacimos en Popayán, trabajamos para el mundo.</h2>
        </div>
        <div className="reveal space-y-4 text-lg text-muted-foreground">
          <p>Empezamos como un pequeño equipo de desarrolladores caucanos que veía a muchas empresas perder horas en hojas de cálculo, correos y procesos a mano. Decidimos cambiar eso.</p>
          <p>Hoy, desde Popayán, Cali y Bogotá, construimos software e inteligencia artificial para empresas de Colombia y del exterior. Te hablamos claro, en tu idioma, y te decimos desde el inicio cuánto cuesta, cuánto se demora y qué vas a recibir.</p>
          <div className="grid grid-cols-3 gap-4 pt-4">
            {[["4","idiomas"],["3","ciudades"],["100%","transparencia"]].map(([n,l]) => (
              <div key={l} className="rounded-2xl bg-muted p-4 text-center"><div className="font-display text-2xl font-bold text-accent">{n}</div><div className="text-sm">{l}</div></div>
            ))}
          </div>
        </div>
      </section>

      <section id="servicios" className="bg-night py-24 text-night-foreground">
        <div className="mx-auto max-w-7xl px-5">
          <div className="reveal max-w-2xl">
            <p className="font-semibold text-accent">Servicios</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">Soluciones que se pagan solas.</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {servicios.map((s, i) => (
              <article key={s.t} className="reveal flex flex-col rounded-3xl border border-night-foreground/10 bg-night-foreground/5 p-8 transition hover:-translate-y-1 hover:border-primary" style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="font-display text-sm text-accent">0{i + 1}</div>
                <h3 className="mt-4 text-2xl font-semibold">{s.t}</h3>
                <p className="mt-3 grow text-night-muted">{s.d}</p>
                <p className="mt-8 font-display text-2xl font-bold">{s.p}</p>
                <a href={WA} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-12 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground hover:bg-primary/90">
                  {s.p === "Consultar" ? "Consultar" : "Lo quiero"}
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="ciudades" className="mx-auto max-w-7xl px-5 py-24">
        <div className="reveal max-w-2xl"><p className="font-semibold text-primary">Desde Colombia</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">Tres ciudades, un mismo equipo.</h2></div>
        <div className="-mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {ciudades.map(([src, n, d], i) => (
            <article key={n} className="reveal-zoom group relative aspect-[3/4] w-[80%] shrink-0 snap-center overflow-hidden rounded-3xl bg-night md:w-auto" style={{ transitionDelay: `${i * 120}ms` }}>
              <img src={src} alt={`Vista de ${n}, Colombia`} loading="lazy" width={768} height={1024} className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-linear-to-t from-night via-night/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-night-foreground">
                <h3 className="text-3xl font-bold">{n}</h3>
                <p className="mt-2 text-night-foreground/80">{d}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="galeria" className="mx-auto max-w-7xl px-5 py-24">
        <div className="reveal"><p className="font-semibold text-primary">Galería</p>
          <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">Así trabajamos.</h2></div>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3">
          {fotos.map(([src, alt]) => (
            <div key={alt} className="reveal-zoom aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
              <img src={src} alt={alt} loading="lazy" width={600} height={450} className="size-full object-cover transition duration-500 hover:scale-105" />
            </div>
          ))}
        </div>
      </section>

      <section id="testimonios" className="bg-muted py-24">
        <div className="mx-auto max-w-7xl px-5">
          <div className="reveal"><p className="font-semibold text-primary">Testimonios</p>
            <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">Lo que dicen nuestros clientes.</h2></div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonios.map((t) => (
              <figure key={t.n} className="reveal rounded-3xl bg-card p-8 shadow-sm">
                <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent-foreground">Ejemplo</span>
                <blockquote className="mt-5 text-lg">“{t.q}”</blockquote>
                <figcaption className="mt-6"><div className="font-semibold">{t.n}</div><div className="text-sm text-muted-foreground">{t.r}</div></figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="contacto" className="mx-auto grid max-w-7xl gap-10 px-5 py-24 md:grid-cols-2">
        <div className="reveal space-y-6">
          <p className="font-semibold text-primary">Ubicación y contacto</p>
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">Te esperamos en Popayán.</h2>
          <div><h3 className="font-semibold">Dirección</h3><p className="text-muted-foreground">Centro histórico, Popayán, Cauca, Colombia</p></div>
          <div><h3 className="font-semibold">Horario</h3><p className="text-muted-foreground">Lunes a viernes: 8:00 a. m. – 6:00 p. m.<br />Sábados: 9:00 a. m. – 1:00 p. m.</p></div>
          <div><h3 className="font-semibold">Redes sociales</h3>
            <div className="mt-3 flex flex-wrap gap-3">
              {[["Instagram","https://instagram.com"],["LinkedIn","https://linkedin.com"],["Facebook","https://facebook.com"]].map(([n,u]) => (
                <a key={n} href={u} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full border border-border px-6 font-medium hover:border-primary hover:text-primary">{n}</a>
              ))}
            </div></div>
          <WaButton className="w-full sm:w-auto" />
        </div>
        <div className="reveal min-h-80 overflow-hidden rounded-3xl border border-border">
          <iframe title="Mapa de Popayán" className="size-full min-h-80" loading="lazy" src="https://www.google.com/maps?q=Popay%C3%A1n,+Cauca,+Colombia&output=embed" />
        </div>
      </section>

      <a href={WA} target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp" className={`animate-float fixed bottom-5 right-5 z-40 grid size-16 place-items-center rounded-full bg-accent text-accent-foreground shadow-xl shadow-accent/40 transition duration-500 ${scrolled ? "opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}>
        <svg viewBox="0 0 24 24" className="size-8" fill="currentColor" aria-hidden><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z"/></svg>
      </a>

      <footer className="bg-night py-12 text-center text-night-muted">
        <p className="font-display text-2xl font-bold text-night-foreground">{SLOGAN}</p>
        <p className="mt-3 text-sm">© {new Date().getFullYear()} {NAME} · Popayán, Cali y Bogotá</p>
      </footer>
    </div>
  );
}
