import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { ChatWidget } from "@/components/chat-widget";
import portraitAsset from "@/assets/portrait-ifeoma.jpg.asset.json";
import { PERSON_ID, SITE_URL, WEBSITE_ID, verificationMeta } from "@/lib/seo";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Ifeoma Ossai Tochukwu | Executive & Administrative Virtual Assistant" },
      {
        name: "description",
        content:
          "Executive and Administrative Virtual Assistant based in Nigeria, providing remote email management, calendar management, executive support and workflow automation for international businesses.",
      },
      { name: "author", content: "Ifeoma Ossai Tochukwu" },
      {
        property: "og:title",
        content: "Ifeoma Ossai Tochukwu | Executive & Administrative Virtual Assistant",
      },
      {
        property: "og:description",
        content:
          "Remote executive and administrative support from Nigeria for international founders, CEOs and business owners.",
      },
      { property: "og:site_name", content: "Ifeoma Ossai Tochukwu" },
      { property: "og:locale", content: "en_US" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...verificationMeta(),
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap",
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
    scripts: [
      { src: "https://www.googletagmanager.com/gtag/js?id=G-6EJ87W8STV", async: true },
      {
        children: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-6EJ87W8STV',{send_page_view:false});`,
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Person",
              "@id": PERSON_ID,
              name: "Ifeoma Ossai Tochukwu",
              jobTitle: "Executive & Administrative Virtual Assistant",
              description:
                "Executive and Administrative Virtual Assistant based in Nigeria, supporting international founders, CEOs and business owners remotely.",
              url: SITE_URL,
              image: `${SITE_URL}${portraitAsset.url}`,
              mainEntityOfPage: `${SITE_URL}/about`,
              email: "mailto:ifeomaossai01@gmail.com",
              telephone: "+2348101791759",
              address: { "@type": "PostalAddress", addressCountry: "NG" },
              sameAs: [
                "https://www.linkedin.com/in/ifeoma-ossai",
                "https://www.upwork.com/freelancers/~01874046ed11a95a09",
              ],
              knowsAbout: [
                "Executive assistance",
                "Administrative support",
                "Email management",
                "Calendar management",
                "Appointment scheduling",
                "Project coordination",
                "Database management",
                "CRM management",
                "Business operations support",
                "Workflow automation",
                "n8n",
                "Zapier",
                "Make.com",
                "GoHighLevel",
              ],
            },
            {
              "@type": "WebSite",
              "@id": WEBSITE_ID,
              url: SITE_URL,
              name: "Ifeoma Ossai Tochukwu",
              description:
                "Portfolio of Ifeoma Ossai Tochukwu, Executive and Administrative Virtual Assistant.",
              inLanguage: "en",
              publisher: { "@id": PERSON_ID },
            },
          ],
        }),
      },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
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
  const router = useRouter();

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest<HTMLElement>(".card-premium");
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      target.style.setProperty("--my", `${e.clientY - rect.top}px`);
    };
    document.addEventListener("mousemove", handler);
    return () => document.removeEventListener("mousemove", handler);
  }, []);

  // Track Google Analytics page views on client-side route changes
  useEffect(() => {
    const track = () => {
      const gtag = (window as any).gtag;
      if (typeof gtag === "function") {
        gtag("event", "page_view", {
          page_path: window.location.pathname + window.location.search,
        });
      }
    };
    track();
    return router.subscribe("onResolved", track);
  }, [router]);

  return (
    <QueryClientProvider client={queryClient}>
      <SiteNav />
      <main>
        {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
        <Outlet />
      </main>
      <SiteFooter />
      <ChatWidget />
    </QueryClientProvider>
  );
}
