import { describe, expect, it } from "vitest";
import { contactSchema, escapeHtml } from "@/lib/contact";

const valid = {
  intent: "hiring",
  name: "Jane Recruiter",
  email: "jane@example.com",
  company: "Example BV",
  message: "We are hiring a Head of Platform Engineering in Amsterdam.",
  website: "",
};

describe("contact form validation", () => {
  it("accepts a complete message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects a bad email and a short message", () => {
    const r = contactSchema.safeParse({
      ...valid,
      email: "nope",
      message: "hi",
    });
    expect(r.success).toBe(false);
    const paths = r.success ? [] : r.error.issues.map((i) => i.path[0]);
    expect(paths).toEqual(expect.arrayContaining(["email", "message"]));
  });

  it("rejects an unknown intent", () => {
    expect(contactSchema.safeParse({ ...valid, intent: "spam" }).success).toBe(
      false,
    );
  });

  it("flags a filled honeypot", () => {
    expect(
      contactSchema.safeParse({ ...valid, website: "http://spam" }).success,
    ).toBe(false);
  });

  it("escapes HTML before it reaches an email", () => {
    expect(escapeHtml(`<script>"x"&'y'</script>`)).toBe(
      "&lt;script&gt;&quot;x&quot;&amp;&#39;y&#39;&lt;/script&gt;",
    );
  });
});
