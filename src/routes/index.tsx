import { ExperienceGrid, HowToTravel, ExperienceAbout } from "@/components/trips/ExperienceSections";
import { InquireForm } from "@/components/trips/InquireForm";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent, type PointerEvent } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { CATEGORY_LABEL, getPublishedArticles, type JournalArticle } from "@/lib/journal-data";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { TripPhotoCredits } from "@/components/trips/TripPhotoCredits";
import { TrovrWelcomeWall } from "@/components/TrovrWelcomeWall";
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/seo";
import { useT } from "@/i18n/useT";
import { seoT } from "@/i18n/seoT";
import { TRIP_HERO_PHOTOS } from "@/lib/trip-hero-photos";
import { trackEvent } from "@/lib/analytics";

export const Route = createFileRoute("/")({
  loader: ({ context }) => ({ locale: (context as { locale?: import("@/i18n").Locale }).locale }),
  head: ({ loaderData }) => {
    const t = seoT(loaderData?.locale);
    return {
      meta: [
        { title: t.seo.homeTitle },
        { name: "description", content: t.seo.homeDescription },
        { property: "og:title", content: t.seo.homeTitle },
        { property: "og:description", content: t.seo.homeDescription },
        { property: "og:url", content: `${SITE_URL}/` },
        { property: "og:image", content: DEFAULT_OG_IMAGE },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: t.seo.homeTitle },
        { name: "twitter:description", content: t.seo.homeDescription },
        { name: "twitter:image", content: DEFAULT_OG_IMAGE },
      ],
      links: [{ rel: "canonical", href: `${SITE_URL}/` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: t.seo.homeTitle,
            description: t.seo.homeDescription,
            url: `${SITE_URL}/`,
            isPartOf: { "@type": "WebSite", name: "Trovr", url: SITE_URL },
            about: [
              "viagens fora do óbvio",
              "viagens individuais e em grupo",
              "experiências de viagem",
              "esportes",
              "natureza",
              "roteiros personalizados",
            ],
          }),
        },

      ],
    };
  },
  component: Index,
});

const HERO_SLIDES = [
  { id: "chicama-surfe", caption: "Surfar a longa esquerda de Chicama · Puerto Malabrigo, Peru" },
  { id: "tonga-jubartes", caption: "Sair de barco para nadar com baleias jubartes · Tonga" },
  { id: "providencia-tubaroes", caption: "Mergulhar com tubarões em Providencia · Colômbia" },
  { id: "kite-a-bordo", caption: "Praticar kitesurf em uma viagem a bordo" },
];

const slidesWithPhotos = HERO_SLIDES.flatMap(({ id, caption }) => {
  const photo = TRIP_HERO_PHOTOS[id];
  return photo ? [{ ...photo, id, caption }] : [];
});

function firstSentence(text: string): string {
  const match = text.match(/^.*?[.!?](\s|$)/);
  return (match?.[0] ?? text).trim();
}

function Index() {
  return (
    <main className="trovr-public experience-site bg-paper text-ink font-sans antialiased">
      <TrovrWelcomeWall />
      <SiteHeader transparent experience />
      <Hero />
      <ExperienceGrid home />
      <HowToTravel />
      <ExperienceAbout />
      <div className="experience-section"><InquireForm /></div>
      <TripPhotoCredits />
      <SiteFooter experience />
    </main>
  );
}

function Hero() {
  const t = useT();
  const slides = slidesWithPhotos;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const dragStart = useRef<{ x: number; y: number } | null>(null);

  function startDrag(event: PointerEvent<HTMLElement>) {
    if (!event.isPrimary || event.button !== 0 || (event.target as HTMLElement).closest("a, button")) {
      return;
    }
    dragStart.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function finishDrag(event: PointerEvent<HTMLElement>) {
    const start = dragStart.current;
    dragStart.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) < 45 || Math.abs(dx) <= Math.abs(dy)) return;
    setPaused(true);
    setActive((value) => (value + (dx < 0 ? 1 : -1) + slides.length) % slides.length);
  }

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion || slides.length <= 1) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, [paused, reduceMotion, slides.length]);

  if (!slides.length) return null;

  return (
    <section
      className="relative isolate min-h-[100svh] touch-pan-y select-none overflow-hidden bg-ink"
      onPointerDown={startDrag}
      onPointerUp={finishDrag}
      onPointerCancel={() => { dragStart.current = null; }}
      onLostPointerCapture={() => { dragStart.current = null; }}
    >
      {slides.map((slide, index) => (
        <img
          key={slide.src}
          src={slide.src}
          data-photo={slide.src.split("/").pop()?.split(".")[0]}
          draggable={false}
          alt={index === active ? slide.alt : ""}
          aria-hidden={index !== active}
          fetchPriority={index === 0 ? "high" : "auto"}
          className="hero-slide absolute inset-0 h-full w-full object-cover transition-opacity duration-700 motion-reduce:transition-none"
          style={{ opacity: index === active ? 1 : 0, objectPosition: slide.objectPosition }}
        />
      ))}
      <div
        aria-hidden
        className="experience-home-overlay pointer-events-none absolute inset-0 z-[1]"
      />

      <div className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-7xl flex-col justify-end px-5 pb-16 pt-28 sm:px-12">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
          <h1 className="font-serif text-[1.625rem] leading-[1.08] tracking-tight text-paper sm:text-[2rem] lg:text-[2.35rem] [&>em]:block">
            {t.home.heroHeadline()}
          </h1>
          <Link to="/trips" className="experience-button experience-button-filled mt-3">Explorar experiências</Link>
          </div>
          <p aria-live={paused ? "polite" : "off"} className="max-w-72 text-pretty text-sm leading-snug text-paper md:text-right">
            <Link to="/trips/$id" params={{ id: slides[active].id }} className="underline underline-offset-4">{slides[active].caption}</Link>
          </p>
        </div>

        <div className="mt-2 flex items-center justify-end text-paper">
          <div role="group" aria-label="Escolher experiência" className="flex min-w-0">
            {slides.map((slide, index) => (
              <button
                key={slide.src}
                type="button"
                aria-label={slide.caption}
                aria-pressed={index === active}
                onClick={() => { setActive(index); setPaused(true); }}
                className="flex h-11 w-8 min-w-0 items-center justify-center rounded-full transition-colors hover:bg-paper/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-paper sm:w-11"
              >
                <span aria-hidden className={index === active ? "size-2 rounded-full bg-paper" : "size-1.5 rounded-full bg-paper/60"} />
              </button>
            ))}
          </div>
          {!reduceMotion && (
            <button
              type="button"
              onClick={() => setPaused((value) => !value)}
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-paper transition-colors hover:bg-paper/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper"
              aria-label={paused ? t.home.playGallery : t.home.pauseGallery}
            >
              {paused ? <Play aria-hidden className="size-4 translate-x-px" /> : <Pause aria-hidden className="size-4" />}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

function SectionIntro({ kicker, title, body }: { kicker: string; title: string; body: string }) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs uppercase tracking-[0.24em] text-coffee">{kicker}</p>
      <h2 className="mt-5 text-balance font-serif text-4xl leading-[1.08] text-ink sm:text-5xl">{title}</h2>
      <p className="mt-6 max-w-2xl text-pretty text-base leading-7 text-coffee sm:text-lg">{body}</p>
    </div>
  );
}

function Stories() {
  const t = useT();
  const articles = getPublishedArticles().slice(0, 3);
  return (
    <section className="px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionIntro
          kicker={t.home.storiesKicker}
          title={t.home.storiesTitle}
          body={t.home.storiesBody}
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-10">
          {articles[0] && (
            <Link
              key={articles[0].id}
              to="/journal/$slug"
              params={{ slug: articles[0].slug }}
              data-analytics-event="read_article"
              data-analytics-name={articles[0].title}
              data-analytics-category={articles[0].category}
              className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
            >
              {articles[0].heroImage && (
                <div className="aspect-[4/3] overflow-hidden rounded-sm bg-ink sm:aspect-[16/10]">
                  <img
                    src={articles[0].heroImage}
                    alt={articles[0].title}
                    loading="lazy"
                    className="card-img h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                  />
                </div>
              )}
              <p className="mt-5 text-xs uppercase tracking-[0.18em] text-coffee">
                {CATEGORY_LABEL[articles[0].category]} · {articles[0].readTime} min de leitura
              </p>
              <h3 className="mt-3 max-w-3xl font-serif text-3xl leading-tight text-ink sm:text-4xl">
                {articles[0].title}
              </h3>
              <p className="mt-3 max-w-2xl text-base leading-6 text-coffee">{articles[0].dek}</p>
            </Link>
          )}
          <div className="divide-y divide-coffee/20 border-y border-coffee/20">
            {articles.slice(1).map((article: JournalArticle) => (
              <Link
                key={article.id}
                to="/journal/$slug"
                params={{ slug: article.slug }}
                data-analytics-event="read_article"
                data-analytics-name={article.title}
                data-analytics-category={article.category}
                className="group block py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
              >
                {article.heroImage && (
                  <div className="aspect-[4/3] overflow-hidden rounded-sm bg-ink lg:aspect-[16/7]">
                    <img
                      src={article.heroImage}
                      alt={article.title}
                      loading="lazy"
                      className="card-img h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                    />
                  </div>
                )}
                <div>
                  <p className="text-[10px] uppercase tracking-[0.18em] text-coffee">
                    {CATEGORY_LABEL[article.category]} · {article.readTime} min
                  </p>
                  <h3 className="mt-2 font-serif text-xl leading-tight text-ink sm:text-2xl">
                    {article.title}
                  </h3>
                  <p className="mt-2 hidden text-sm leading-6 text-coffee sm:line-clamp-2">
                    {article.dek}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <Link
          to="/journal"
          className="mt-10 inline-flex min-h-11 items-center gap-2 text-xs uppercase tracking-[0.16em] text-coffee hover:text-ink"
        >
          {t.home.storiesCta} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

function Manifesto() {
  const t = useT();
  return (
    <section className="bg-sand px-6 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:gap-20">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-coffee">
            {t.home.manifestoKicker}
          </p>
          <h2 className="mt-5 text-balance font-serif text-4xl leading-[1.08] text-ink sm:text-5xl">
            {t.home.manifestoHeadline()}
          </h2>
        </div>
        <div className="space-y-6 text-base leading-7 text-coffee sm:text-lg">
          <p>{t.home.manifestoP1}</p>
          <p>{t.home.manifestoP2}</p>
          <p className="font-serif text-xl italic text-ink">{t.home.manifestoClosing}</p>
        </div>
      </div>
    </section>
  );
}

function Founder() {
  const t = useT();
  return (
    <section className="px-6 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-20">
        <div className="aspect-[4/5] overflow-hidden rounded-sm bg-sand">
          <img
            src="/images/hero/kite-licensed.webp"
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-coffee">{t.home.founderKicker}</p>
          <h2 className="mt-5 text-balance font-serif text-4xl leading-[1.08] text-ink sm:text-5xl">
            {t.home.founderTitle}
          </h2>
          <p className="mt-7 text-base leading-7 text-coffee sm:text-lg">{t.home.founderBody}</p>
          <p className="mt-5 text-sm text-coffee">Curadoria Trovr</p>
          <Link
            to="/about"
            className="mt-8 inline-flex min-h-11 items-center gap-2 text-xs uppercase tracking-[0.16em] text-coffee hover:text-ink"
          >
            {t.home.founderCta} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ItineraryService() {
  const t = useT();
  return (
    <section className="border-y border-coffee/10 bg-sand/55 px-6 py-20 text-ink sm:py-28">
      <div className="mx-auto max-w-5xl text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-coffee">{t.home.serviceKicker}</p>
        <h2 className="mx-auto mt-5 max-w-4xl text-balance font-serif text-4xl leading-[1.08] sm:text-5xl">
          {t.home.serviceTitle}
        </h2>
        <p className="mx-auto mt-7 max-w-3xl text-base leading-7 text-coffee sm:text-lg">
          {t.home.serviceBody}
        </p>
        <p className="mx-auto mt-4 max-w-3xl text-sm leading-6 text-coffee/80">
          {t.home.serviceDisclaimer}
        </p>
        <Link
          to="/viagem"
          search={{}}
          data-analytics-event="open_viagem_offer"
          data-analytics-name="home_service"
          className="mt-9 inline-flex items-center gap-3 rounded-full bg-sage px-7 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-paper transition-colors hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage"
        >
          {t.home.serviceCta} <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

function Newsletter() {
  const t = useT();
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    const data = new FormData(event.currentTarget);
    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data as unknown as Record<string, string>).toString(),
      });
      const body = await response.text();
      const captured =
        response.ok && (response.redirected || /form submission has been received/i.test(body));
      if (!captured) throw new Error("Formulário não capturado");
      trackEvent("newsletter_signup", { source: "home" });
      setDone(true);
    } catch {
      setError(t.newsletter.error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="newsletter" className="bg-ink px-6 py-20 text-paper sm:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs uppercase tracking-[0.24em] text-sand">{t.newsletter.kicker}</p>
        <h2 className="mt-5 text-balance font-serif text-4xl leading-[1.08] sm:text-5xl">
          {t.newsletter.headline()}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-7 text-paper/80 sm:text-lg">
          {t.newsletter.subtext}
        </p>
        {done ? (
          <p className="mt-10 font-serif text-xl italic text-sand">{t.newsletter.success}</p>
        ) : (
          <form
            name="newsletter"
            method="POST"
            data-netlify="true"
            netlify-honeypot="bot-field"
            onSubmit={onSubmit}
            className="mx-auto mt-10 flex max-w-2xl flex-col gap-3 sm:flex-row"
          >
            <input type="hidden" name="form-name" value="newsletter" />
            <p className="hidden">
              <label>
                Não preencha: <input name="bot-field" />
              </label>
            </p>
            <label htmlFor="newsletter-email" className="sr-only">
              Endereço de email
            </label>
            <input
              id="newsletter-email"
              type="email"
              name="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder={t.newsletter.emailPlaceholder}
              className="min-h-12 min-w-0 flex-1 rounded-full border border-paper/50 bg-paper/10 px-6 text-base text-paper placeholder:text-paper/60 focus:border-paper focus:outline-none"
            />
            <label htmlFor="newsletter-phone" className="sr-only">
              WhatsApp com DDD
            </label>
            <input
              id="newsletter-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              placeholder="WhatsApp com DDD"
              className="min-h-12 min-w-0 flex-1 rounded-full border border-paper/50 bg-paper/10 px-6 text-base text-paper placeholder:text-paper/60 focus:border-paper focus:outline-none"
            />
            <button
              type="submit"
              disabled={submitting}
              className="min-h-12 rounded-full bg-sage px-7 text-xs font-medium uppercase tracking-[0.16em] text-paper transition-colors hover:bg-terracotta disabled:opacity-60"
            >
              {submitting ? t.newsletter.subscribing : t.newsletter.subscribe}
            </button>
          </form>
        )}
        {error && (
          <p role="alert" className="mt-4 text-sm text-sand">
            {error}
          </p>
        )}
      </div>
    </section>
  );
}

function HomeFaq() {
  const t = useT();
  return (
    <section className="px-6 py-20 sm:py-28" aria-labelledby="home-faq-title">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs uppercase tracking-[0.24em] text-coffee">{t.home.faqKicker}</p>
        <h2
          id="home-faq-title"
          className="mt-5 text-balance font-serif text-4xl leading-[1.08] text-ink sm:text-5xl"
        >
          {t.home.faqTitle}
        </h2>
        <div className="mt-10 divide-y divide-coffee/20 border-y border-coffee/20">
          {t.home.faq.map((item) => (
            <details key={item.question} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-serif text-xl text-ink sm:text-2xl">
                {item.question}
                <span aria-hidden className="text-coffee transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-3xl text-base leading-7 text-coffee">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
