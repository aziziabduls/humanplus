import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "HUMAN PLUS: Human-centered technology studio",
  description:
    "HUMAN PLUS brings together human insight, interface design, and software engineering to build meaningful digital products and experiences.",
  openGraph: {
    type: "website",
    title: "HUMAN PLUS — Human First. Technology Forward.",
    description:
      "Technology should make us more human. Discover the HUMAN PLUS approach to thoughtful digital products and experiences.",
    images: ["/share.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "HUMAN PLUS — Human First. Technology Forward.",
    description:
      "Technology should make us more human. Discover the HUMAN PLUS approach to thoughtful digital products and experiences.",
    images: ["/share.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

const BRAND_TOKENS = `:root {
  --p-bg: #f0eee8; --p-surface: #ffffff; --p-ink: #17191b; --p-muted: #5b5d5d;
  --p-accent: #e4775e; --p-accent-ink: #111111; --p-action: #17191b; --p-action-ink: #f0eee8;
  --p-inv-bg: #17191b; --p-inv-surface: #232527; --p-inv-ink: #f0eee8; --p-inv-muted: #959593;
  --p-inv-accent: #e4775e; --p-inv-accent-ink: #111111; --p-inv-action: #17191b; --p-inv-action-ink: #f0eee8;
  --font-display: "Host Grotesk", system-ui, sans-serif;
  --font-text: "Host Grotesk", system-ui, sans-serif;
  --display-weight: 400;
  --display-tracking: -0.035em;
  --display-tracking-xl: -0.04em;
  --color-sage: #aeb9a5;
  --color-border: #d8d6cf;
}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-type="service"
      data-radius="soft"
      data-buttons="tonal"
      data-motion=""
      suppressHydrationWarning
    >
      <head>
        <meta name="site-kind" content="other" />
        <meta name="page-type" content="service" />
        <meta name="theme-color" content="#f0eee8" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400..700&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <link rel="stylesheet" href="/assets/diagrams/diagram.css" />
        <link rel="stylesheet" href="/assets/moments/word-highlight/moment.css" />
        <style dangerouslySetInnerHTML={{ __html: BRAND_TOKENS }} />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link
          rel="modulepreload"
          href="/assets/moments/word-highlight/moment.js"
        />
      </head>
      <body>
        <Script id="taste-enter-guard" strategy="beforeInteractive">
          {`document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500);`}
        </Script>
        {children}
        <Script
          src="/assets/system.js"
          type="module"
          strategy="afterInteractive"
        />
        <Script
          src="/assets/motion/motion.js"
          type="module"
          strategy="afterInteractive"
        />
        <Script
          src="/assets/layout/layout.js"
          type="module"
          strategy="afterInteractive"
        />
        <Script
          src="/assets/diagrams/mount.js"
          type="module"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
