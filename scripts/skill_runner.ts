import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
