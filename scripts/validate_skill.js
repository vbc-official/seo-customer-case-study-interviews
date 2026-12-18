#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
  "id": "320",
  "slug": "seo-customer-case-study-interviews",
  "title": "Turning Customer Wins into Proof-Rich B2B Case Studies",
  "description": "Plans customer interviews, extracts quantified before-and-after proof, and writes persuasive B2B case studies structured for sales enablement and organic conversion.",
  "category": "SEO, Content & Copywriting",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Customer Profile & Context",
      "detail": "Company name, industry, size, interviewee name/title, and approval/anonymization constraints."
    },
    {
      "field": "Raw Interview Transcript or Notes",
      "detail": "Call transcript, email Q&A, or CSM account notes detailing usage and results."
    },
    {
      "field": "Verified Metrics",
      "detail": "Before/after KPIs, timeframe to value, and internal usage stats."
    },
    {
      "field": "Target Buyer Objections",
      "detail": "Key skepticism points from prospects (implementation effort, ROI timeline, team adoption)."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Prepare Targeted Interview Questions (If Pre-Interview)",
      "actions": [
        "Draft 8-10 chronological questions covering: prior workaround, breaking point, evaluation criteria, implementation reality, and measurable impact.",
        "Include specific prompts to elicit numbers ('Roughly how many hours per week did that take before?')."
      ]
    },
    {
      "stepTitle": "Mine the Transcript for Hero Metrics and Quotes",
      "actions": [
        "Extract the 3 strongest quantified outcomes and 3-4 verbatim quotes that sound human and specific.",
        "Identify the exact objection the customer had before buying and how it resolved."
      ]
    },
    {
      "stepTitle": "Draft the Executive Summary & Headline",
      "actions": [
        "Write an outcome-led headline (`How [Customer] Cut [Pain] by [X%] in [Timeframe] Using [Product]`).",
        "Build a 3-statAt-a-Glance callout box + Company Profile sidebar (Industry, Team Size, Use Case, Key Results)."
      ]
    },
    {
      "stepTitle": "Write the Narrative Arc (Challenge -> Solution -> Results)",
      "actions": [
        "Detail the Challenge with concrete operational friction, then show the Solution in practical workflow steps.",
        "Present Results with before/after metrics, verbatim quotes, and future plans."
      ]
    },
    {
      "stepTitle": "Extract Multi-Channel Proof Snippets",
      "actions": [
        "Pull 2-3 short pull-quotes for landing pages, 1 slide summary for sales decks, and 1 social post.",
        "Send final draft with highlighted quotes/metrics for formal customer sign-off."
      ]
    }
  ],
  "rules": [
    "Headline Formula: 'How [Customer] [Achieved Quantified Result] in [Timeframe]'.",
    "Quote Authenticity: Preserve the customer's natural voice; only lightly edit verbal stumbles without altering meaning.",
    "Objection Mirror: Every case study should address at least 1 common prospect fear (setup time, migration, or adoption)."
  ],
  "pitfalls": [
    "Writing a 1,500-word product brochure that barely mentions the customer's actual workflow or metrics.",
    "Publishing unverified or exaggerated numbers that legal/PR forces you to retract later.",
    "Burying the best metric in paragraph 9 instead of the headline and summary box."
  ],
  "checklist": [
    "Customer interview guide (if pre-call) or extracted metric/quote matrix (if post-call).",
    "Complete B2B Case Study draft (Headline, At-a-Glance Stats, Challenge, Solution, Results, CTA).",
    "Reusable proof kit: 3 landing-page pull quotes, 1 sales-deck slide summary, 1 LinkedIn post.",
    "Customer approval and metric-verification checklist."
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
