# Vulnerabilities

Findings of the vulnerability scans of an endpoint.

## Overview

The Vulnerabilities tab shows the alerts raised by the endpoint's DAST scans. Scans are configured in [Settings > Scanning](./settings.md#scanning).

![DVWA vulnerability findings and Scan runs controls in the demo](/img/apid/v9/demo/endpoint-vulnerabilities.png)

## How to Use

1. Go to **Stack > APID > Endpoints** and select an endpoint.
2. Open the **Vulnerabilities** tab.
3. Choose **Latest run** to see the findings of the most recent scan, or **All runs**.

Each finding shows its severity, the alert name, URL, parameters, scan target, the run that found it, its owner and its status. Click a finding to see:

| Section | Description |
| --- | --- |
| Overview | Description, occurrences, CVE and CVSS score where known |
| Request / Response | The request that triggered the alert and the response |
| References | Links to more information |
| Workflow | Owner, status and history |

### Retest a Finding

After a fix, click **Retest** on the finding. APID repeats the check that raised it and closes the finding if the issue is gone.

### Scan Runs

Open **Scan runs** to see every run of the endpoint's scan with its status and progress. Pause, resume or cancel a running scan, and click **Generate PDF report** on a finished run to download its report.
