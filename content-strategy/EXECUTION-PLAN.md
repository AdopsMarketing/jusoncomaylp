# Jus' Onco — Content Strategy Execution Plan
**Created:** 2026-05-12
**Client root:** /Users/orangecarrotops/Jus Onco/
**Content strategy folder:** /Users/orangecarrotops/Jus Onco/content-strategy/

---

## Session start instruction — read this first every time

Read this file before doing anything. The next task is always the next ❌ in the draft queue. Do not re-run completed workflows. Do not ask what the project is about.

---

## Client context

- **Business:** Jus' Onco — independent oncology clinic, Chennai (two locations, unnamed in marketing)
- **Services:** Medical oncology, chemotherapy, cancer care coordination, cost estimation, insurance facilitation
- **Locations:** Two clinics in Chennai — marketed as "Jus Onco, Chennai" / "Two convenient locations in Chennai." Never name localities in marketing copy.
- **Target market:** India — primarily Chennai; secondary Trichy (high CPL efficiency ₹338). Patients and caregivers researching cancer treatment costs. Mix of recently diagnosed, currently-in-treatment, and caregiver decision-makers.
- **Goal:** Lead generation via WhatsApp + call + form. Primary conversion = written estimate request.
- **YMYL:** Yes — Strict. GPTZero threshold: <20% AI probability per page.
- **Competitors:** Apollo Hospitals Chennai, Fortis Healthcare, Kauvery Hospital, Manipal Hospitals (indirect: Practo, Clinicspots, CancerRounds as aggregators)
- **Doctors / authors:** Named oncologist(s) with MBBS/MD/DM credentials — placeholder in briefs as `[Dr. Name], DM Medical Oncology, [X] years` — client to confirm actual names. EEAT requires real named author on every page.
- **Positioning rule:** Chennai level only. Never name Anna Nagar, Royapettah, or any locality. "Two convenient locations in Chennai" is the correct form.
- **Key differentiators:**
  1. Written estimate before treatment begins — specific, committed, not a "range"
  2. ₹30,000 average per chemotherapy cycle (Aug '24–Jan '25, 90% of cycles)
  3. 90% of patients complete their full treatment journey (vs. dropout at corporate)
  4. Independence from hospital systems — no upselling, no unnecessary admissions
- **Design system (for writer):**
  - Serif (Source Serif 4): H1–H4, pull quotes, prices
  - Mono (JetBrains Mono): eyebrows, stats, line-item values, receipt data
  - Sans (Geist): body text, UI labels
  - Palette: warm cream bg, deep ink primary, teal = positive/saved, terracotta = strikethrough/accent
  - Receipt table format: corporate price struck through in terracotta → Jus' Onco price in teal mono
  - Section eyebrows: mono uppercase with hairline rule above (e.g., `01 — THE COST REALITY`)
  - Documentary rhythm: 7 numbered sections per LP
  - No emoji, no AI-generated medical imagery, no stock photos
  - Three CTAs: primary book (ink-on-cream pill), ghost WhatsApp button, floating bottom-right phone+WhatsApp pair
  - CTA obligation language: "Free · No obligation" / "Estimate in < 24 hours"
  - "Written estimate" phrase to appear 3× on every page (design principle)

---

## Workflow status

| Workflow | Output file | Status | Date |
|---|---|---|---|
| 01 — Research | `research-raw.md` | ✅ | 2026-05-12 |
| 02 — Topical map | `topical-map.md` | ❌ | — |
| 03 — Content network | `content-network.md` | ❌ | — |
| 04 — LP Briefs | `briefs/` (4 pages) | ✅ | 2026-05-12 |

*Note: Topical map (02) and content network (03) are deferred. These 4 LPs are paid search LPs with immediate CvR urgency — briefs written directly from SERP research + LP audit. Run 02–03 when expanding to organic blog/condition pages.*

---

## Draft queue

| # | Page | Brief | Draft | QA |
|---|---|---|---|---|
| 1 | `/lp/cancer-treatment-cost` | `briefs/lp-cancer-treatment-cost.md` | ❌ | ❌ |
| 2 | `/lp/oncologist-near-me` | `briefs/lp-oncologist-near-me.md` | ❌ | ❌ |
| 3 | `/lp/cancer-treatment-chennai` | `briefs/lp-cancer-treatment-chennai.md` | ❌ | ❌ |
| 4 | `/lp/jus-onco-chennai` | `briefs/lp-jus-onco-chennai.md` | ❌ | ❌ |

Drafts → `content-strategy/drafts/[slug].md`
QA reports → `content-strategy/drafts/[slug]-humanization-report.md`

Priority: LP 1 first (cost-intent is the highest-volume SKAG cluster and aligns with the core positioning). Then LP 2. LPs 3–4 after.

---

## Standard session prompt

```
Read /Users/orangecarrotops/Jus Onco/content-strategy/EXECUTION-PLAN.md first.

Use the ai-writing agent.
Brief: /Users/orangecarrotops/Jus Onco/content-strategy/briefs/[slug].md
Output draft: /Users/orangecarrotops/Jus Onco/content-strategy/drafts/[slug].md
```

---

## Known data points (use verbatim in copy — these are the honest numbers)

| Stat | Value | Attribution |
|---|---|---|
| Chemo cost per cycle (Jus' Onco) | ₹30,000 average | Aug '24–Jan '25, 90% of cycles |
| Chemo cost per cycle (corporate Chennai) | ₹82,800–₹2,07,000 | HDFC Ergo / public sources |
| Treatment completion rate | 90% | Jus' Onco patient data |
| Typical savings on full treatment | ₹2.5–5 lakhs | Internal estimate |
| Estimate turnaround | < 24 hours | Service promise |
| Trichy CPL | ₹338 | Google Ads, last 30 days |

*Never invent figures. If a stat isn't in this table or confirmed by client, write it as a range with source attribution or cut it.*
