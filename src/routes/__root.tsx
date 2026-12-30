import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { QuickQuoteWidget } from "@/components/quick-quote-widget";
import { SiteAnalytics } from "@/components/site-analytics";
import { jsonLdForPath } from "@/lib/seo";
import { webMcpBootstrap } from "@/lib/webmcp";
import appCss from "../styles.css?url";

const APP_NAME = "Rhino Rides";

export const Route = createRootRoute({
  head: ({ matches }) => {
    const notFound = matches.some((match) => match.status === "notFound" || match._notFound);
    const pathname = matches[matches.length - 1]?.pathname ?? "/";
    return {
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        title: notFound
          ? "Page Not Found | Rhino Rides"
          : "Mobile Auto Detailing & Ceramic Coating in Chesapeake, VA | Rhino Rides",
      },
      {
        name: "description",
        content:
          "Rhino Rides Mobile Auto Detailing and Ceramic Coating in Chesapeake, VA. Calls every day, 8 am-8 pm. Detailing Saturday & Sunday, 8 am-8 pm. Call 757.276.1298.",
      },
      { name: "theme-color", content: "#0a0a0a" },
    ],
    links: [
      { rel: "icon", href: "/favicon.ico", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32.png" },
      { rel: "icon", type: "image/png", sizes: "16x16", href: "/favicon-16.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700&family=Oswald:wght@500;600;700&display=swap",
      },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(jsonLdForPath(pathname, notFound)) },
      { children: webMcpBootstrap() },
    ],
    };
  },
  component: () => (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
          <SiteAnalytics />
          <QuickQuoteWidget />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});

export { APP_NAME };
