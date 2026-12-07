import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { site } from "@/content/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});
const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Infrastructure, Cloud & AI Engineering`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Infrastructure Architect",
    "Platform Engineering Manager",
    "Cloud Consultant",
    "AI Forward Deployed Engineer",
    "Disaster Recovery",
    "VMware",
    "Automation",
    "Netherlands",
  ],
  authors: [{ name: site.name, url: site.links.linkedin }],
  openGraph: {
    type: "profile",
    title: `${site.name} | Infrastructure, Cloud & AI Engineering`,
    description: site.description,
    url: site.url,
    siteName: site.name,
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0e0f11" },
    { media: "(prefers-color-scheme: light)", color: "#f7f7f5" },
  ],
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "IT Infrastructure Platforms Manager",
  description: site.description,
  url: site.url,
  sameAs: [site.links.linkedin, site.links.github],
  knowsAbout: [
    "Infrastructure architecture",
    "Private and hybrid cloud",
    "Infrastructure automation",
    "Disaster recovery",
    "Enterprise AI infrastructure",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${interTight.variable}`}
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
