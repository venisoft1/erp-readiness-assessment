# ERP Readiness Assessment

A free, self-contained self-assessment for organizations preparing an ERP (Enterprise Resource
Planning) implementation — written with small and mid-sized manufacturers in mind. Thirty-one
statements across six domains produce a score per domain, an overall readiness band, a prioritized
"where to start" list, and separate flags for critical foundations and the weakest domain.

This web tool (**v1.1**) extends **Template 01** of the openly licensed **DRM Success Framework v1.0**
(https://drmsolutions.us/resources). The deposited Template 01 is a fifteen-statement version; this
page keeps those statements and adds a technology-and-integration domain, a team-capacity item,
deeper per-statement guidance, and a richer report (see the changelog below).

## Run it

- **Online:** https://venisoft1.github.io/erp-readiness-assessment/ (GitHub Pages — this version)
- **Locally:** download this repository, then in its folder run `python -m http.server 8000` and open
  http://localhost:8000. (Opening `index.html` directly from disk will not load `assessment.json`.)
- **Your own copy:** fork the repository and enable GitHub Pages on the `main` branch. If you do,
  remove or replace the DRM Solutions logo and name (see [Trademarks](#trademarks)).

No build step, no dependencies, no tracking. Answers stay in the browser and are never sent anywhere.

## The six domains

| Domain | What it checks |
|---|---|
| Governance and sponsorship | Decision rights, scope, ownership, resourcing, executive support |
| Process ownership | Current-state knowledge and ownership of future-state decisions |
| Data readiness | Data ownership, quality, migration scope, validation |
| Technology and integration readiness | Integrations, environments, infrastructure, reporting |
| Testing and controls | Acceptance criteria, end-to-end scenarios, compliance evidence |
| People and change readiness | User participation, training, communications, support transition |

Each statement is scored 0 (not in place) to 3 (consistently in place). Domain score =
sum ÷ (3 × number of statements) × 100; overall = average of the six domains. Bands: 85+ advanced
readiness · 70–84 prepared with gaps · 40–69 developing readiness · below 40 foundation needed. A few
statements are marked **critical**: if one is scored 0–1 it is listed as a critical gap regardless of
the overall score, and the weakest domain is highlighted separately.

## Adapting it

All wording, domains, scoring scale, bands and recommendations are in `assessment.json`. Edit that
file to translate the assessment or add domains; `assessment.js` needs no change.

## For teaching

[`TEACHING-PROMPTS.md`](TEACHING-PROMPTS.md) is a **Campus Prompt Pack** — a set of copy-paste prompts
that turn the AI assistant your school already licenses into a readiness tutor, a planning assistant,
and classroom activities (interpret a result, Socratic coaching, draft a planning artifact, generate a
fictional case company, build a lesson, or quiz). No software, no account, no API key, and nothing is
sent beyond what you paste into your institution's approved AI. CC BY 4.0.

## Limitations

A structured planning and discussion tool, not an audit, certification, legal opinion or compliance
determination. The bands are not benchmarked against a population of companies.

## Changelog

- **v1.1.8 (2026-12-08):** Branding pass — no change to the statements, scoring or bands, and nothing
  new is loaded or sent (the added logo files are served from this same repository). Added the DRM
  Solutions mark to the header and the full lockup to the footer, and a favicon. The DRM Solutions name
  and logo are trademarks of DRM Solutions LLC and are not covered by the MIT or CC BY licences — see
  [`TRADEMARKS.md`](TRADEMARKS.md); remove or replace them in a fork.
- **v1.1.7 (2026-12-08):** Interface polish pass — no change to the statements, scoring or bands, and
  nothing new is loaded or sent. Themed the browser surfaces that normally ship with defaults (text
  selection, the text caret and the scrollbar now use the palette); scores and counts use tabular
  figures so they line up; the answer options gained a hover state and the buttons gained hover and
  active states; the page title and the overall-score number were tightened; and the results panel now
  eases in once when shown (disabled under reduced-motion).
- **v1.1.6 (2026-12-07):** Shareable-link preview image — no change to the statements, scoring or
  bands, and nothing new is loaded or sent when you use the tool. Added a 1200×630 card image
  (`og-card.png`) referenced by the Open Graph and Twitter Card tags, so a shared link now shows a
  branded preview card instead of a plain link. The image is a static file served from the same
  repository; the tool itself still loads only its own files.
- **v1.1.5 (2026-12-07):** Shareable-link and discoverability metadata — no change to the statements,
  scoring or bands, and nothing new is loaded or sent. Added a page description plus Open Graph and
  Twitter Card meta tags so a shared link shows a clean title and description preview, and a canonical
  URL for search engines.
- **v1.1.4 (2026-12-07):** Usability and reporting round — no change to the statements, scoring or
  bands. A "Copy results as text" button puts a plain-text summary (per-domain scores and the
  statements marked low) on the clipboard, ready to paste into an email, a report, or the Campus Prompt
  Pack; the copy stays on your device. A "Jump to a domain" navigation and a per-domain answered count
  help on the long form. The results table colour-codes each domain's score bar by the same thresholds
  as the bands (the number is still the value). Printing now outputs the results report when results
  are showing and a blank worksheet otherwise, with colours preserved in the PDF. The online link now
  points to the GitHub Pages copy of this version.
- **v1.1.3 (2026-12-07):** Presentation and print pass — no change to the statements, scoring or bands.
  Printing (or "save as PDF") now outputs the results report on its own instead of the blank
  questionnaire; a completion progress bar accompanies the "statements remaining" count; the header
  states the tool's plain properties (vendor-neutral, no sign-up, nothing leaves the browser, open
  source, framework-linked); and minor results spacing and label polish.
- **v1.1.2 (2026-12-07):** Follow-up accessibility fixes — the keyboard-focus outline now uses the
  high-contrast teal (the earlier aqua outline was below a 3:1 contrast ratio), and the results table's
  horizontal-scroll region is keyboard-focusable and labelled. No change to the statements, scoring or
  bands.
- **v1.1.1 (2026-12-07):** Accessibility and usability pass — no change to the statements, scoring or
  bands. Darker form-control and answer-chip borders and a darker "critical" badge for stronger colour
  contrast; the meaning of a "critical" statement is now shown in the page rather than only in a
  tooltip; visible keyboard-focus outlines and a highlight on the selected answer; results now open on
  a focusable heading, respect reduced-motion preferences, and the results table carries a caption and
  proper row and column headers; the "Show results" button now moves to the first unanswered statement
  instead of staying disabled; the page reflows without a horizontal scrollbar on very narrow screens;
  and the footer links the Campus Prompt Pack. (Usability improvements; not an audited conformance
  claim.)
- **v1.1.0 (2026-12-07):** Added a technology-and-integration domain; expanded to thirty-one
  statements across six domains; added per-statement "why / looks like" guidance, critical-foundation
  flags, a weakest-domain highlight and a prioritized action list. Domain coverage was cross-checked
  against market and academic readiness models — a coverage check, not a benchmark. Statements remain
  openly licensed and not benchmarked.
- **v1.0.0 (2026-11-05):** Fifteen statements across five domains (Template 01 of the DRM Success
  Framework v1.0).

## Licence and credit

Code: MIT (see `LICENSE`). Assessment content: part of the DRM Success Framework v1.0 by Deni Ruben
Moreira, CC BY 4.0 — credit "DRM Success Framework v1.0, Deni Ruben Moreira" when you reuse it.

## Trademarks

"DRM Solutions", "DRM Success Framework", and the DRM Solutions logo and mark are trademarks of DRM
Solutions LLC. The MIT licence (code) and CC BY 4.0 (assessment content) do **not** grant any right to
use these marks. **If you fork this project, remove or replace the logo files (`drm-mark.svg`,
`drm-logo.svg`), the favicon, and the DRM Solutions name and mark in `index.html`;** keep the CC BY
credit for the assessment content. See [`TRADEMARKS.md`](TRADEMARKS.md).

Issues and pull requests are welcome.
