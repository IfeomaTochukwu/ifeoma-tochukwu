/**
 * Generates the GitHub-facing portfolio: README.md plus one markdown case study
 * per project in docs/case-studies/. Run with: bun run export:portfolio
 * Every project added on the Portfolio page is picked up automatically.
 */
import { mkdirSync, writeFileSync, rmSync, copyFileSync, existsSync } from "node:fs";
import { caseStudies, type CaseStudy } from "../src/data/case-studies";
import { caseStudyKind, projectKindLabels } from "../src/data/portfolio";

const SITE = "https://ifeoma-tochukwu.lovable.app";
const OUT = "docs/case-studies";

const abs = (u?: string) => (!u ? undefined : u.startsWith("http") ? u : `${SITE}${u}`);
const list = (items: string[]) => items.map((i) => `- ${i}`).join("\n");

function caseStudyMarkdown(cs: CaseStudy) {
  const img = abs(cs.image);
  const extra = abs(cs.extraImage);
  const gallery = (cs.gallery ?? [])
    .map((g) => {
      const name = (g.src.split("/").pop() ?? "").split("?")[0].replace(/-[A-Za-z0-9_]{8,}\./, ".");
      const local = `src/assets/${name}`;
      if (existsSync(local)) {
        copyFileSync(local, `${OUT}/images/${name}`);
        return `![${g.alt}](images/${name})`;
      }
      return `![${g.alt}](${abs(g.src)})`;
    })
    .join("\n");
  return `# ${cs.title}

**Project type:** ${projectKindLabels[caseStudyKind(cs.id)]}
**Scenario:** ${cs.client}

${cs.summary}

${img ? `![${cs.imageAlt ?? cs.title}](${img})\n` : ""}${extra ? `![${cs.extraImageAlt ?? cs.title}](${extra})\n` : ""}${gallery ? `${gallery}\n` : ""}
## The business problem

${cs.challenge}

## The automation solution

${cs.solution}

## How the workflow works

${list(cs.overview)}

## Key features

${list(cs.features)}

## Tools used

${cs.tools.map((t) => `\`${t}\``).join(" · ")}

## How it runs

| Detail | What it means |
| --- | --- |
${cs.impact.map((m) => `| **${m.value}** | ${m.label} |`).join("\n")}

## Expected business benefits

${list(cs.results)}

---

[Back to all case studies](../../README.md) · [See it on the live site](${SITE}/portfolio#${cs.id})
`;
}

function readme() {
  const rows = caseStudies
    .map(
      (cs) =>
        `| [${cs.title}](docs/case-studies/${cs.id}.md) | ${projectKindLabels[caseStudyKind(cs.id)]} | ${cs.client} | ${cs.tools
          .slice(0, 4)
          .join(", ")} |`,
    )
    .join("\n");

  return `# Ifeoma Ossai Tochukwu | AI & Workflow Automation Portfolio

I build automation workflows that help businesses reduce repetitive tasks, manage
information, improve follow-ups and simplify daily operations. I am also an Executive and
Administrative Virtual Assistant, and that background helps me understand a business
process before I automate it.

**Live portfolio:** ${SITE}
**Hire me on Upwork:** https://www.upwork.com/freelancers/~01874046ed11a95a09
**LinkedIn:** https://www.linkedin.com/in/ifeoma-ossai
**Executive and administrative support portfolio:** https://gamma.app/docs/Ifeoma-Ossai-Tochukwu-Portfolio-1muksoyw3njjslz


---

## Workflow automation case studies

| Project | Type | Scenario | Core tools |
| --- | --- | --- | --- |
${rows}

Each case study documents the business problem, the automation solution, how the workflow
works, the tools used and the expected business benefits, with the workflow canvas included.
For demonstration projects, the benefits describe what the workflow is designed to deliver,
not measured client results.

---

## What I work with

**Services:** business process automation, administrative workflow automation, CRM and lead
management automation, email and follow-up automation, appointment scheduling automation,
AI agents and assistants, data management and workflow integration

**Automation platforms:** n8n, Zapier, Make.com, GoHighLevel
**AI:** conversational agents, document and resume analysis, summarisation, priority scoring
**Data & CRM:** Airtable, Google Sheets, HubSpot-style CRMs
**Comms:** Gmail, Slack, WhatsApp Business
**Scheduling:** Google Calendar, Google Meet
**Custom logic:** JavaScript inside workflow steps

---

## How I approach automation projects

1. **Discovery**: I map the process as it runs today and find the steps worth automating.
2. **Design**: I plan the trigger, the logic, the business rules and the fallbacks.
3. **Build**: I connect the tools, write any custom logic and test with real data.
4. **Handover**: You get a working workflow, documentation and support after launch.

---


## About this repository

This repository holds the source code of my portfolio website and the written case studies
above. The case-study markdown is generated from the site content, so it stays in sync with
the live portfolio.

<sub>Generated automatically from the portfolio site content.</sub>
`;
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(`${OUT}/images`, { recursive: true });
for (const cs of caseStudies) {
  writeFileSync(`${OUT}/${cs.id}.md`, caseStudyMarkdown(cs));
}
writeFileSync("README.md", readme());
console.log(`Exported ${caseStudies.length} case studies to ${OUT} and refreshed README.md`);
