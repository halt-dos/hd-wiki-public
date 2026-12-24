# Findings

Weaknesses found in the collection's code and dependencies, and the work to fix them.

## Overview

The Findings tab lists everything the repository scans found in the selected version:

| Source | Finds |
| --- | --- |
| Dependencies (SCA) | Known vulnerabilities in libraries |
| Code (SAST) | Unsafe code patterns |
| AI code review | Issues found by the AI code review |
| API authorization | APIs at risk of BOLA, BFLA or BOPLA |
| AI risks, SaaS risks, Crypto risks | Risks from the AI-BOM, SaaSBOM and CBOM |

The summary at the top shows open findings by severity and by source, and the remediation status.

![Findings overview by severity and source for OWASP Juice Shop in the demo](/img/apid/v9/demo/collection-findings.png)

## How to Use

1. Go to **Stack > APID > Collections** and select a collection.
2. Open the **Findings** tab.
3. Filter by source, severity, status, owner, or by **Since last scan**: All open, New, Still open or Fixed.
4. Click a finding to see its details: the code or component, the fixed version, CWE, CVSS, OWASP category, references and its history.

### Work on a Finding

Select one or more findings and choose an action.

| Action | Effect |
| --- | --- |
| Create task | Assign the finding to a person with a due date. It moves to In progress and appears in [Tasks](../tasks.md) |
| Mark as resolved | Says a fix is in. The next complete scan confirms it as Fixed, or reopens it |
| Snooze | Hides the finding and skips it in the pull-request gate until a chosen day |
| Accept risk | Keeps the finding as a known, accepted risk. It is hidden and skipped by the gate. Optionally set a review date |
| Suppress | Hides a finding that does not apply, with a reason. It is skipped by the gate |
| Reopen | Moves the finding back to Open |

### AI Confidence Score

When the AI confidence score is on, each SAST finding shows whether the AI provider judged it a likely false positive. The score is advice only; findings are never changed automatically.

### Virtual Patch

For a vulnerable library, the finding shows whether a virtual patch is available. Deploy it to block the exploit until the library is upgraded. See [Suggestions](../suggestions.md).

Use **Generate report** to create a report or **Export CSV** to download the list when those actions are available.
