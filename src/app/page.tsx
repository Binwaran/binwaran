import { routing } from "@/i18n/routing";

const target = `/${routing.defaultLocale}/`;

// Static export has no server redirects: "/" is a tiny HTML page that forwards
// to the default locale via meta refresh (no JS needed), with a visible fallback link.
export default function RootPage() {
  return (
    <html lang="en">
      <head>
        <meta httpEquiv="refresh" content={`0; url=${target}`} />
        <meta name="robots" content="noindex" />
        <link rel="canonical" href={target} />
        <title>Nofffie</title>
      </head>
      <body style={{ margin: 0, background: "#04120F", color: "#E8FFF6", fontFamily: "system-ui, sans-serif" }}>
        <p style={{ padding: 24 }}>
          <a href={target} style={{ color: "#5FF0BE" }}>
            Continue to Nofffie →
          </a>
        </p>
      </body>
    </html>
  );
}
