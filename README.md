# Turning Customer Wins into Proof-Rich B2B Case Studies (Biến thành công khách hàng thành Case Study B2B giàu bằng chứng)

> **Category / Danh mục:** SEO, Content & Copywriting | **Repository:** `vbc-official/seo-customer-case-study-interviews` | **License:** MIT

- **EN:** Plans customer interviews, extracts quantified before-and-after proof, and writes persuasive B2B case studies structured for sales enablement and organic conversion.
- **VI:** **Biến thành công khách hàng thành Case Study B2B giàu bằng chứng** - Lên kế hoạch phỏng vấn khách hàng, khai thác số liệu trước-sau định lượng và viết Case Study B2B thuyết phục phục vụ cả đội ngũ bán hàng lẫn chuyển đổi tự nhiên.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Turning Customer Wins into Proof-Rich B2B Case Studies** (**Biến thành công khách hàng thành Case Study B2B giàu bằng chứng**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Preparing an interview guide for a happy customer who agreed to a case study.
- Turning raw interview transcripts and support metrics into a polished, credible B2B customer story.
- Building vertical-specific social proof for landing pages, sales decks, and comparison pages.
- Replacing vague 'they loved our product' blurbs with concrete ROI narratives.

**Sample Prompts (EN / VI):**
- *"Use `seo-customer-case-study-interviews` to execute Turning Customer Wins into Proof-Rich B2B Case Studies for my current project."*
- *"Áp dụng skill `seo-customer-case-study-interviews` (Biến thành công khách hàng thành Case Study B2B giàu bằng chứng) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Turning Customer Wins into Proof-Rich B2B Case Studies."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- A case study is a story of transformation: Baseline Pain -> Failed Alternatives -> Turning Point -> Quantified Outcome.
- The customer is the hero, not your software; highlight their team's smart decision and measurable win.
- Anchor the headline and summary box in hard numbers (hours saved, % lift, revenue recovered, migration speed).
- Never fabricate or round up metrics; confirm exact quote attribution and approval before publishing.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Customer Profile & Context** | Company name, industry, size, interviewee name/title, and approval/anonymization constraints. |
| **Raw Interview Transcript or Notes** | Call transcript, email Q&A, or CSM account notes detailing usage and results. |
| **Verified Metrics** | Before/after KPIs, timeframe to value, and internal usage stats. |
| **Target Buyer Objections** | Key skepticism points from prospects (implementation effort, ROI timeline, team adoption). |

**Sample JSON Payload (`input.json`):**
```json
{
  "Customer Profile & Context": "<Company name, industry, size, interviewee name/t>",
  "Raw Interview Transcript or Notes": "<Call transcript, email Q&A, or CSM account notes>",
  "Verified Metrics": "<Before/after KPIs, timeframe to value, and inter>",
  "Target Buyer Objections": "<Key skepticism points from prospects (implementa>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Prepare Targeted Interview Questions (If Pre-Interview)
  - Draft 8-10 chronological questions covering: prior workaround, breaking point, evaluation criteria, implementation reality, and measurable impact.
  - Include specific prompts to elicit numbers ('Roughly how many hours per week did that take before?').

### Step 2: Mine the Transcript for Hero Metrics and Quotes
  - Extract the 3 strongest quantified outcomes and 3-4 verbatim quotes that sound human and specific.
  - Identify the exact objection the customer had before buying and how it resolved.

### Step 3: Draft the Executive Summary & Headline
  - Write an outcome-led headline (`How [Customer] Cut [Pain] by [X%] in [Timeframe] Using [Product]`).
  - Build a 3-statAt-a-Glance callout box + Company Profile sidebar (Industry, Team Size, Use Case, Key Results).

### Step 4: Write the Narrative Arc (Challenge -> Solution -> Results)
  - Detail the Challenge with concrete operational friction, then show the Solution in practical workflow steps.
  - Present Results with before/after metrics, verbatim quotes, and future plans.

### Step 5: Extract Multi-Channel Proof Snippets
  - Pull 2-3 short pull-quotes for landing pages, 1 slide summary for sales decks, and 1 social post.
  - Send final draft with highlighted quotes/metrics for formal customer sign-off.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Headline Formula: 'How [Customer] [Achieved Quantified Result] in [Timeframe]'.
- Quote Authenticity: Preserve the customer's natural voice; only lightly edit verbal stumbles without altering meaning.
- Objection Mirror: Every case study should address at least 1 common prospect fear (setup time, migration, or adoption).

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Writing a 1,500-word product brochure that barely mentions the customer's actual workflow or metrics.
- [!] Publishing unverified or exaggerated numbers that legal/PR forces you to retract later.
- [!] Burying the best metric in paragraph 9 instead of the headline and summary box.

### Verification Checklist
- [ ] Customer interview guide (if pre-call) or extracted metric/quote matrix (if post-call).
- [ ] Complete B2B Case Study draft (Headline, At-a-Glance Stats, Challenge, Solution, Results, CTA).
- [ ] Reusable proof kit: 3 landing-page pull quotes, 1 sales-deck slide summary, 1 LinkedIn post.
- [ ] Customer approval and metric-verification checklist.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/seo-customer-case-study-interviews.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\seo-customer-case-study-interviews` (Windows) or `~/.gemini/config/plugins/seo-customer-case-study-interviews` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/seo-customer-case-study-interviews/` into `.agents/skills/seo-customer-case-study-interviews` or `.claude/skills/seo-customer-case-study-interviews`.

### Repository Layout / Cấu trúc tệp
```text
seo-customer-case-study-interviews/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/seo-customer-case-study-interviews/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
