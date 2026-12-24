import { practices, servicesByPractice } from "@/data/services";
import { engagementModels, faqs } from "@/data/content";
import { roles } from "@/data/roles";
import { site } from "@/data/site";

export const dynamic = "force-static";

/**
 * /llms.txt — a plain-text summary for AI assistants and answer engines,
 * which B2B buyers increasingly use to find vendors.
 */
export function GET() {
  const lines: string[] = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `Tagline: ${site.tagline}`,
    `Location: ${site.location}`,
    `Email: ${site.email}`,
    `Phone: ${site.phones.map((p) => p.display).join(", ")}`,
    "",
    "## Services",
    "",
  ];
  for (const p of practices) {
    lines.push(`### ${p.title}`, "", p.summary, "");
    for (const s of servicesByPractice(p.id)) {
      lines.push(`- [${s.title}](${site.url}/services/${s.slug}): ${s.short}`);
    }
    lines.push("");
  }
  lines.push("## Engagement models", "");
  for (const m of engagementModels) lines.push(`- ${m.title} (${m.duration}): ${m.body}`);
  lines.push("", "## FAQ", "");
  for (const f of faqs) lines.push(`- Q: ${f.q}`, `  A: ${f.a}`);
  lines.push(
    "",
    "## Pages",
    "",
    `- [Services](${site.url}/services)`,
    `- [Approach](${site.url}/approach)`,
    `- [About](${site.url}/about)`,
    `- [Careers](${site.url}/careers): ${roles.length} open roles`,
    `- [Contact](${site.url}/contact)`,
    "",
  );
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
