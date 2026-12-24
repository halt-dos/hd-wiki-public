# Rules

Custom traffic rules and DAST rules for one endpoint.

## Overview

The Rules tab has two sets of rules that apply only to this endpoint. Select **Traffic Rules** or **DAST Rules** at the top.

![Traffic Rules view and DAST Rules tab for the DVWA test endpoint](/img/apid/v9/demo/endpoint-rules.png)

## Traffic Rules

Custom WAF rules matched against the endpoint's live traffic. Matches are recorded as incidents. A rule can also be created on a connected Haltdos WAF from its row, so the WAF enforces it.

| Rule | What it does |
| --- | --- |
| Firewall | Flags requests that match, or do not match, a pattern, the same way the core rule set does |
| Enumeration | Detects credential stuffing and guessing: a client IP that tries too many different values, or one value too many times, on a tracked field |
| Response | Flags sensitive content in responses. This is passive: matches are reported as data leaks and nothing is masked |
| Whitelist | Excludes trusted requests, IPs, parameters or rule IDs from the custom rules |

### Enumeration Rule Fields

- **Track Location**: where the account identifier is read from: query or body parameter, header, cookie or body field.
- **Parameter**: the exact field name, for example `username`.
- **Max Enumerations**: unique values allowed per client IP in the track window.
- **Max Login Attempts**: attempts against one value allowed per client IP in the track window.
- **Track Duration (sec)**: the tracking window, 1 to 3600 seconds.

## DAST Rules

Endpoint-specific checks and finding controls for DAST scans of applications you manage.

| Rule | What it does |
| --- | --- |
| Attack | Adds an application-specific check to a scan |
| Enumeration | Checks whether approved application paths return matching responses |
| Response | Checks the endpoint's responses for a pattern or a missing header, without sending an attack |
| Whitelist | Stops scans from testing matching requests, or hides matching findings |
| Override | Changes the severity of matching findings, or turns a scan check off for matching requests |

## How to Use

1. Go to **Stack > APID > Endpoints** and select an endpoint.
2. Open the **Rules** tab and select **Traffic Rules** or **DAST Rules**.
3. Select the rule type and click to add a rule.
4. Fill in the fields and save.

:::tip
Use DAST Whitelist rules for findings that do not apply to your application. Ignored findings are counted in the scan's notices so nothing is hidden silently.
:::
