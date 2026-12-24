# Rules

Custom SAST rules for the collection's repository.

## Overview

Add your own static-analysis rules, or tune the built-in ones, for this collection only.

| Rule | What it does |
| --- | --- |
| Code | Finds code patterns or tainted data |
| Secrets | Finds text matching a regular expression, such as API keys or passwords |
| Whitelist | Hides findings from matching files or rules. Ignored findings also stop failing the CI/CD gate and are counted in the scan's notices |
| Override | Changes the severity of matching findings, or turns a rule off |

![Code, Secrets, Whitelist, and Override rules on the Juice Shop demo repository](/img/apid/v9/demo/collection-rules.png)

## How to Use

1. Go to **Stack > APID > Collections** and select a collection.
2. Open **Rules** and select the rule type.
3. Add a rule, fill in its fields and save.

### Code Rule Types

- **Code Pattern**: a Semgrep pattern to find, for example `dangerous($X)`. `$X` matches anything.
- **Taint**: **Sources** where untrusted data comes from, **Sinks** it must not reach, and **Sanitizers** that make it safe. One pattern per line.
- **Rule YAML**: a full Semgrep rule file. If the scanner rejects it, the scan's notices show why.

Every code and secret rule can set the severity, CWE, OWASP category, languages, and include or exclude paths (one glob per line, for example `src/**` or `**/test/**`).

Rules apply from the next scan of the repository.
