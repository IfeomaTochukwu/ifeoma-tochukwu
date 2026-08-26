/**
 * Generates the GitHub-facing portfolio: README.md plus one markdown case study
 * per project in docs/case-studies/. Run with: bun run export:portfolio
 * Every project added on the Portfolio page is picked up automatically.
 */
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { caseStudies, type CaseStudy } from "../src/data/case-studies";

const SITE = "https://ifeoma-tochukwu.lovable.app";
const OUT = "docs/case-studies";

const abs = (u?: string) => (!u ? undefined : u.startsWith("http") ? u : `${SITE}${u}`);
const list = (items: string[]) => items.map((i) => `- ${i}`).join("\n");

function caseStudyMarkdown(cs: CaseStudy) {
  const img = abs(cs.image);
  const extra = abs(cs.extraImage);
  return `# ${cs.title}

**Client type:** ${cs.client}

${cs.summary}

${img ? `![${cs.imageAlt ?? cs.title}](${img})\n` : ""}${extra ? `![${cs.extraImageAlt ?? cs.title}](${extra})\n` : ""}
## The challenge

${cs.challenge}

## What I built

${cs.solution}

## How the workflow runs

${list(cs.overview)}

## Key features

${list(cs.features)}

## Tools used

${cs.tools.map((t) => `\`${t}\``).join(" · ")}

## Impact

| Result | What it means |
| --- | --- |
${cs.impact.map((m) => `| **${m.value}** | ${m.label} |`).join("\n")}

## Outcomes

${list(cs.results)}

## What I took away

${cs.lessons}

---

[Back to all case studies](../../README.md) · [See it on the live site](${SITE}/portfolio#${cs.id})
`;
}

function readme() {
  const rows = caseStudies
    .map(
      (cs) =>
        `| [${cs.title}](docs/case-studies/${cs.id}.md) | ${cs.client} | ${cs.tools
          .slice(0, 4)
          .join(", ")} |`,
    )
    .join("\n");

  return `# Ifeoma Ossai Tochukwu — AI Automation Specialist & Workflow Consultant

I design AI agents and automated workflows that remove repetitive work from businesses:
lead capture, bookings, customer support, recruitment screening, payment follow-ups and
order routing that run without anyone starting them.

**Live portfolio:** ${SITE}
**Hire me on Upwork:** https://www.upwork.com/freelancers/~01874046ed11a95a09
**LinkedIn:** https://www.linkedin.com/in/ifeoma-ossai
**Email:** ifeomaossai01@gmail.com

---

## Case studies

| Project | Client type | Core tools |
| --- | --- | --- |
${rows}

Each case study documents the business problem, the workflow design, the tools connected,
the automation logic and the measured impact, with the actual workflow canvas included.

---

## What I work with

**Automation platforms:** n8n, Make, Zapier
**AI:** conversational agents, document and resume analysis, summarisation, priority scoring
**Data & CRM:** Airtable, Google Sheets, HubSpot-style CRMs
**Comms:** Gmail, Slack, WhatsApp Business
**Scheduling:** Google Calendar, Google Meet
**Custom logic:** JavaScript inside workflow steps

---

## How I work

1. **Discovery** — I map the process as it runs today and find the steps worth automating.
2. **Design** — I plan the trigger, the logic, the business rules and the fallbacks.
3. **Build** — I connect the tools, write any custom logic and test with real data.
4. **Handover** — You get a working workflow, documentation and support after launch.

[Book a free automation discovery call](https://calendly.com/ifeomaossai01/free-ai-automation-discovery-call)

---

## About this repository

This repository holds the source code of my portfolio website and the written case studies
above. The case-study markdown is generated from the site content, so it stays in sync with
the live portfolio.

<sub>Generated automatically from the portfolio site content.</sub>
`;
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
for (const cs of caseStudies) {
  writeFileSync(`${OUT}/${cs.id}.md`, caseStudyMarkdown(cs));
}
writeFileSync("README.md", readme());
console.log(`Exported ${caseStudies.length} case studies to ${OUT} and refreshed README.md`);
