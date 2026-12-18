#!/usr/bin/env python3
"""Python runner and input validator for seo-customer-case-study-interviews."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
