import { describe, expect, it } from "vitest";
import { AI_SAFE_STATUSES, faq, overlap, projects, stats, site } from "@/content/site";

describe("portfolio content guardrails", () => {
  it("never shows AI work as delivered", () => {
    for (const p of projects.filter((p) => p.ai)) {
      expect(
        AI_SAFE_STATUSES,
        `${p.title} must not be marked delivered`,
      ).toContain(p.status);
    }
  });

  it("anonymizes every project client", () => {
    const employers =
      /\b(CIB|ING|Ahold|AlexBank|ADIB|Vodafone|Emirates NBD|Exact)\b/i;
    for (const p of projects) expect(p.client).not.toMatch(employers);
  });

  it("keeps private financial amounts off the site", () => {
    const text = JSON.stringify({ projects, stats, site, faq, overlap });
    expect(text).not.toMatch(/\$\s?\d/);
  });

  it("uses the approved estate figures", () => {
    const values = stats.map((s) => s.value);
    expect(values).toContain("7,000+");
    expect(values).toContain("~70%");
  });
});
