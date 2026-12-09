import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";

import appCss from "../styles.css?url";
import { CATALOG, DEFAULT_LOCALE, type Locale } from "@/i18n";
import { detectLocale } from "@/i18n/detect";
import { htmlLang, ogLocale } from "@/i18n/seoT";
import { useT } from "@/i18n/useT";
import { WhatsAppContact } from "@/components/WhatsAppContact";
import { AnalyticsManager } from "@/components/Analytics";

function NotFoundComponent() {
  const t = useT();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">{t.notFound.title}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{t.notFound.body}</p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t.notFound.goHome}
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  const t = useT();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          {t.errorPage.title}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">{t.errorPage.body}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {t.errorPage.tryAgain}
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            {t.notFound.goHome}
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  beforeLoad: () => {
    return { locale: detectLocale() };
  },
  head: ({ match }) => {
    const locale: Locale = (match.context as { locale?: Locale }).locale ?? DEFAULT_LOCALE;
    const t = CATALOG[locale];
    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "google-site-verification",
          content: "vjvuvmMVr9fZ0tqsFQfjhqkvVbbsr_k6j_mzs-DJWbU",
        },
        { title: t.seo.siteTitle },
        { name: "description", content: t.seo.siteDescription },
        { name: "author", content: "Trovr" },
        { property: "og:title", content: t.seo.siteTitle },
        { property: "og:description", content: t.seo.siteDescription },
        { property: "og:type", content: "website" },
        { property: "og:locale", content: ogLocale(locale) },
        { name: "twitter:card", content: "summary" },
        { name: "twitter:title", content: t.seo.siteTitle },
        { name: "twitter:description", content: t.seo.siteDescription },
      ],
      links: [
        {
          rel: "stylesheet",
          href: appCss,
        },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": "https://trovr.com.br/#organization",
                name: "Trovr",
                url: "https://trovr.com.br",
                description: t.seo.siteDescription,
                founder: { "@type": "Person", name: "Pamela Sarti" },
              },
              {
                "@type": "WebSite",
                "@id": "https://trovr.com.br/#website",
                name: "Trovr",
                url: "https://trovr.com.br",
                inLanguage: "pt-BR",
                publisher: { "@id": "https://trovr.com.br/#organization" },
              },
            ],
          }),
        },
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  const { locale } = Route.useRouteContext();
  return (
    <html lang={htmlLang(locale ?? DEFAULT_LOCALE)}>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
      <AnalyticsManager />
      <WhatsAppContact />
    </QueryClientProvider>
  );
}
