<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

Use the shared discovery-call URL for booking CTAs, preserving the established booking destination across pages.
Keep positioning copy separate from automation case-study data so positioning updates do not rewrite project evidence.
The link to the separate administrative-support portfolio lives in src/lib/site-config.ts and is shown site-wide from the footer, so every page carries it once.
Automation services live in src/data/services.ts (each one names the existing case study that backs it) and portfolio categories, work samples and demonstration/client labels in src/data/portfolio.ts, so pages and the GitHub export share one source.
Shared schema ids, job titles, sameAs profile links and search-tool verification codes live in src/lib/seo.ts, so structured data on every page points at one Person entity.
