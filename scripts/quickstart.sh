#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="320"
SKILL_SLUG="seo-customer-case-study-interviews"
REPO_URL="https://github.com/vbc-official/seo-customer-case-study-interviews.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Customer Profile & Context" "Company name, industry, size, interviewee name/title, and approval/anonymization constraints."
  printf '  - %s: %s\n' "Raw Interview Transcript or Notes" "Call transcript, email Q&A, or CSM account notes detailing usage and results."
  printf '  - %s: %s\n' "Verified Metrics" "Before/after KPIs, timeframe to value, and internal usage stats."
  printf '  - %s: %s\n' "Target Buyer Objections" "Key skepticism points from prospects (implementation effort, ROI timeline, team adoption)."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Customer interview guide (if pre-call) or extracted metric/quote matrix (if post-call)."
  printf '%s\n' "2. [ ] Complete B2B Case Study draft (Headline, At-a-Glance Stats, Challenge, Solution, Results, CTA)."
  printf '%s\n' "3. [ ] Reusable proof kit: 3 landing-page pull quotes, 1 sales-deck slide summary, 1 LinkedIn post."
  printf '%s\n' "4. [ ] Customer approval and metric-verification checklist."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
