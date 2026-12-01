import { routing } from "@/i18n/routing";

// Global 404 (served as out/404.html by static hosts).
export default function NotFound() {
  return (
    <html lang="en">
      <head>
        <title>Page not found — Nofffie</title>
        <meta name="robots" content="noindex" />
      </head>
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          background: "#04120F",
          color: "#E8FFF6",
          fontFamily: "system-ui, sans-serif",
          textAlign: "center",
        }}
      >
        <div>
          <p style={{ fontSize: 13, letterSpacing: "0.14em", color: "#5FF0BE", margin: 0 }}>404</p>
          <h1 style={{ margin: "12px 0 24px", fontWeight: 600 }}>Page not found</h1>
          <a href={`/${routing.defaultLocale}/`} style={{ color: "#5FF0BE" }}>
            Back to home
          </a>
        </div>
      </body>
    </html>
  );
}
