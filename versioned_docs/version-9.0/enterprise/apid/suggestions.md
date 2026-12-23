# Suggestions

Recommended WAF rules and virtual patches.

## Overview

Suggestions turns what APID sees into rules you can apply. It has two views: **From incidents** and **From scans**.

## From Incidents

Rules suggested from the incidents on your endpoints, most important first.

| Type | Description |
| --- | --- |
| WAF exception | A whitelist rule for requests that are blocked but legitimate |
| Bot rule | A rule for automated clients |
| Rate limit rule | A rate limit for an API under heavy or abusive use |

Click a suggestion to see what to do, the evidence and the WAF rule as JSON, which you can copy. Click **Create whitelist rule** to add the rule to the endpoint directly.

![From incidents view of Suggestions in the demo](/img/apid/v9/demo/suggestions-incidents.png)

## From Scans

Virtual patches for vulnerable libraries found by SCA. A virtual patch blocks the exploit of a CVE until the library is upgraded.

| Action | Effect |
| --- | --- |
| Deploy locally | Records matches on the sensor. It does not block |
| Deploy to the WAF | Deploys locally, then pushes the rule to the WAF console |

The State column shows whether a patch is not deployed, partly deployed or deployed on the endpoints bound to the collection. If no signature is published for a CVE, upgrading is the only remedy.

![From scans view of Suggestions in the demo](/img/apid/v9/demo/suggestions-scans.png)

## How to Use

1. Go to **Stack > APID > Suggestions** and select **From incidents** or **From scans**.
2. Search, or filter by status.
3. Open a suggestion and apply it, or click **Mark done**, **Suppress** or **Reopen**.
