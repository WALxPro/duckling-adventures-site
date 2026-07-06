import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { BackToTop } from "../components/BackToTop";

function NotFoundComponent() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", background: "var(--parchment-light)", flexDirection: "column", textAlign: "center", gap: "16px" }}>
      <h1 style={{ fontSize: "80px", color: "var(--forest-green)" }}>404</h1>
      <p style={{ color: "var(--deep-brown)" }}>This trail leads nowhere. Let's head back home.</p>
      <Link to="/" className="btn btn-primary">Return Home</Link>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", background: "var(--parchment-light)", flexDirection: "column", textAlign: "center", gap: "16px" }}>
      <h1 style={{ color: "var(--forest-green)" }}>Something went sideways.</h1>
      <p style={{ color: "var(--deep-brown)" }}>Try again, or head home to the map.</p>
      <div style={{ display: "flex", gap: "12px" }}>
        <button onClick={() => { router.invalidate(); reset(); }} className="btn btn-primary">Try again</button>
        <a href="/" className="btn btn-secondary">Go home</a>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Verona Evans, Children's Book Author of The Secret of Larkin Lake" },
      { name: "description", content: "Verona Evans is the author of The Secret of Larkin Lake, the first book in the Adventures of Darby Duck and Friends series for young explorers ages 5 to 10." },
      { name: "author", content: "Verona Evans" },
      { property: "og:title", content: "Verona Evans, Adventures for Young Explorers" },
      { property: "og:description", content: "Meet Darby Duck, Carl the Cat, and Melvin the Monkey in The Secret of Larkin Lake, a warm chapter book adventure by Verona Evans." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;700;800&family=Fredoka:wght@400;500;600;700&family=Nunito:wght@400;600;700&family=Caveat:wght@500;700&display=swap" },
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

  return (
    <QueryClientProvider client={queryClient}>
      <Navbar />
      <main className="page-fade" key={typeof window !== "undefined" ? window.location.pathname : "ssr"}>
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </QueryClientProvider>
  );
}
