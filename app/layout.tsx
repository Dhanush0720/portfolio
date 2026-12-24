import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dhanush Sudarshanam — Full-Stack & ServiceNow Developer",
  description:
    "Portfolio of Dhanush Sudarshanam, B.Tech AI & ML student, full-stack developer, and ServiceNow CSA and CAD certified developer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* precedence lets React hoist this link; without it, the comment Netlify
            injects into <head> causes a hydration error (#418). */}
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Mono:wght@400;500;600&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
          precedence="default"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
