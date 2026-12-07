import { PlatformStack } from "@/components/platform-stack";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section
      id="top"
      className="grid items-center gap-10 pt-10 pb-12 md:pt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"
    >
      <div className="flex flex-col gap-6">
        <p className="text-muted">
          {site.eyebrow}
          <span className="block text-[15px]">{site.location}</span>
        </p>
        <h1 className="font-display text-[clamp(2.4rem,5vw,3.6rem)] leading-[1.04] font-bold tracking-tight text-balance">
          {site.headline}
        </h1>
        <p className="max-w-xl text-lg text-soft">{site.subline}</p>
        <p className="text-[15px] text-muted">{site.roles.join(" · ")}</p>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <a href="#work">Explore my work</a>
          </Button>
          <Button asChild variant="secondary">
            {site.links.cv ? (
              <a href={site.links.cv} download>
                Download CV
              </a>
            ) : (
              <a href="#contact">Request my CV</a>
            )}
          </Button>
          {site.links.booking ? (
            <Button asChild variant="secondary">
              <a
                href={site.links.booking}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book a discovery call
              </a>
            </Button>
          ) : null}
        </div>
      </div>
      <PlatformStack />
    </section>
  );
}
