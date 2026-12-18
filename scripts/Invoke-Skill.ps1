<#
.SYNOPSIS
PowerShell runner for standalone skill repository seo-customer-case-study-interviews.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal', 'Playbook')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/seo-customer-case-study-interviews'
)

$ErrorActionPreference = 'Stop'
$SkillId = '320'
$SkillSlug = 'seo-customer-case-study-interviews'
$RepoUrl = 'https://github.com/vbc-official/seo-customer-case-study-interviews.git'

$RequiredInputs = @(
    @{ Field = 'Customer Profile & Context'; Detail = 'Company name, industry, size, interviewee name/title, and approval/anonymization constraints.' },
    @{ Field = 'Raw Interview Transcript or Notes'; Detail = 'Call transcript, email Q&A, or CSM account notes detailing usage and results.' },
    @{ Field = 'Verified Metrics'; Detail = 'Before/after KPIs, timeframe to value, and internal usage stats.' },
    @{ Field = 'Target Buyer Objections'; Detail = 'Key skepticism points from prospects (implementation effort, ROI timeline, team adoption).' }
)
$Checklist = @(
    'Customer interview guide (if pre-call) or extracted metric/quote matrix (if post-call).',
    'Complete B2B Case Study draft (Headline, At-a-Glance Stats, Challenge, Solution, Results, CTA).',
    'Reusable proof kit: 3 landing-page pull quotes, 1 sales-deck slide summary, 1 LinkedIn post.',
    'Customer approval and metric-verification checklist.'
)

$WorkflowSteps = @(
    @{ Step = 'Prepare Targeted Interview Questions (If Pre-Interview)'; Actions = @('Draft 8-10 chronological questions covering: prior workaround, breaking point, evaluation criteria, implementation reality, and measurable impact.', 'Include specific prompts to elicit numbers (''Roughly how many hours per week did that take before?'').') },
    @{ Step = 'Mine the Transcript for Hero Metrics and Quotes'; Actions = @('Extract the 3 strongest quantified outcomes and 3-4 verbatim quotes that sound human and specific.', 'Identify the exact objection the customer had before buying and how it resolved.') },
    @{ Step = 'Draft the Executive Summary & Headline'; Actions = @('Write an outcome-led headline (`How [Customer] Cut [Pain] by [X%] in [Timeframe] Using [Product]`).', 'Build a 3-statAt-a-Glance callout box + Company Profile sidebar (Industry, Team Size, Use Case, Key Results).') },
    @{ Step = 'Write the Narrative Arc (Challenge -> Solution -> Results)'; Actions = @('Detail the Challenge with concrete operational friction, then show the Solution in practical workflow steps.', 'Present Results with before/after metrics, verbatim quotes, and future plans.') },
    @{ Step = 'Extract Multi-Channel Proof Snippets'; Actions = @('Pull 2-3 short pull-quotes for landing pages, 1 slide summary for sales decks, and 1 social post.', 'Send final draft with highlighted quotes/metrics for formal customer sign-off.') }
)
$Rules = @(
    'Headline Formula: ''How [Customer] [Achieved Quantified Result] in [Timeframe]''.',
    'Quote Authenticity: Preserve the customer''s natural voice; only lightly edit verbal stumbles without altering meaning.',
    'Objection Mirror: Every case study should address at least 1 common prospect fear (setup time, migration, or adoption).'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Turning Customer Wins into Proof-Rich B2B Case Studies'
            Category = 'SEO, Content & Copywriting'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Playbook' {
        Write-Output "Playbook for $SkillSlug ($SkillId)"
        for ($i = 0; $i -lt $WorkflowSteps.Count; $i++) {
            Write-Output ("{0}. {1}" -f ($i + 1), $WorkflowSteps[$i].Step)
            foreach ($act in $WorkflowSteps[$i].Actions) { Write-Output "   - $act" }
        }
        Write-Output "Rules:"
        foreach ($r in $Rules) { Write-Output "  * $r" }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
