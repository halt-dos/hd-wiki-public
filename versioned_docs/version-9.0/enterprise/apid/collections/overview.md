# Overview

A summary of the APIs and risks of a collection, and where to start a scan.

## Overview

The Overview tab shows the collection at a glance.

| Section | Description |
| --- | --- |
| Run a scan | Start a repository scan now |
| API Inventory | APIs discovered, and how many expose personal data |
| Authentication coverage | Percentage of authenticated APIs, and the authenticated and unauthenticated counts |
| Privilege escalation | APIs at risk of broken object-level authorization (BOLA), broken function-level authorization (BFLA) and broken object property-level authorization (BOPLA, writable fields) |
| Remediation | Open findings by status: open, in progress, resolved, accepted, snoozed and suppressed |
| Top vulnerabilities | The most serious open findings with their owner and status |

![Scan options, API inventory, and authorization findings for OWASP Juice Shop](/img/apid/v9/demo/collection-overview.png)

## How to Use

1. Go to **Stack > APID > Collections** and select a collection.
2. Open the **Overview** tab.

### Run a Scan

Pick the scan types to run now and click to start. This run does not change the scan types or schedule saved in **Settings > Scanning**.

| Scan type | What it does |
| --- | --- |
| API discovery | Lists the APIs defined in the code |
| SAST | Finds unsafe code patterns |
| SBOM | Lists the libraries and frameworks |
| SCA | Matches libraries against known vulnerabilities |
| AI-BOM | Lists AI models, providers, SDKs and agents |
| SaaS-BOM | Lists the third-party services the code calls |
| Crypto-BOM | Lists certificates, keys and crypto libraries |
| AI code review | Reviews the code with an AI provider |

For SAST you can also turn on the **AI confidence score** for this run. It checks each SAST finding and marks likely false positives; findings are never changed automatically. AI features need an [AI provider](../ai_providers.md).

While a scan runs, a banner shows its progress. Click **Cancel scan** to stop it; nothing from that run is saved and the previous results stay.
