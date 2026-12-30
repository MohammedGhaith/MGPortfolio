import { SiteHeader } from "@/components/site-header";
import { About } from "@/components/sections/about";
import { Career } from "@/components/sections/career";
import { Contact } from "@/components/sections/contact";
import { Expertise } from "@/components/sections/expertise";
import { Faq } from "@/components/sections/faq";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { ProofStrip } from "@/components/sections/proof-strip";
import { Services } from "@/components/sections/services";
import { Work } from "@/components/sections/work";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-[#111]"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="mx-auto max-w-[1240px] px-5 md:px-8">
        <Hero />
        <ProofStrip />
        <Work />
        <About />
        <Career />
        <Expertise />
        <Services />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
