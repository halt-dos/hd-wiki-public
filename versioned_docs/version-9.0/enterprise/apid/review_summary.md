# Review summary

This review records the corrections and new coverage in the version 9.0 APID documentation rewrite. [Source review in Claude](https://claude.ai/artifact/BBRC7iJGZrRMKpKHcopnLn#review)

![APID menus in the Haltdos demo](/img/apid/v9/demo/endpoints.png)

## Documentation corrections

| Area | Earlier documentation | Updated guidance |
| --- | --- | --- |
| [Tasks](./tasks.md) | Background jobs such as scans and imports | Tasks are findings assigned to people with due dates. The page tracks open, overdue, and closed work. |
| Integration | WAF listener, sharing options, and sync interval | Integration covers [Source Control](./source_control.md), [WAF Integration](./integration.md), and [AI Providers](./ai_providers.md). The WAF form uses the console address, stack ID, API token, and attacker IP feed. |
| [Change Tracking](./endpoints/change_tracking.md) and APID overview | The earlier definitions used zombie, shadow, and rogue categories. | A **zombie** API still receives calls after removal from source code. A **shadow** API receives calls and has never appeared in source code. An **orphan** API appears in source code and has received no calls in 30 days. |
| [Collections](./collections/collections.md) | A **Shadow Baseline** setting | APID uses repository code as the baseline. |
| [Collection Settings](./collections/settings.md) | Repository URL and token fields, plus an **SCA Scanning** section | Select a repository from the [Repositories](./repositories.md) catalog. **Scanning** covers the collection's available scan types. |
| [Endpoint Settings](./endpoints/settings.md) | A standalone **DAST Scan** section | **Scanning** includes the schedule, cool-off periods, and scan profile. **CI/CD** covers deployment-triggered scans. |
| [Sensors](./sensors.md) | Shadow services under Sensors and WAF-only log sources | [Shadow Services](./shadow_services.md) has its own page. Log sensors support WAF, Nginx, Apache, Tomcat, IIS, and custom templates. |
| Reports | A dedicated list of PDF reports | Generate endpoint PDFs from completed [scan runs](./endpoints/vulnerabilities.md#scan-runs). Collection views offer **Generate report** where available. |
| [Repositories](./repositories.md) | An aggregate framework and language count | The guide names the supported languages and gives framework examples. |

## New coverage

- **Endpoints** adds [Rules](./endpoints/rules.md), the [Agent](./endpoints/agent.md), live-traffic retention, scan authentication, cool-off periods, and scanning after deployments.
- **Collections** adds [AI-BOM, SaaSBOM, and CBOM](./collections/sbom.md), [collection rules](./collections/rules.md), on-demand scans, and [finding workflows](./collections/findings.md) for assigning, snoozing, accepting, and suppressing findings.
- **Integration** covers hosted and self-hosted [source control connections](./source_control.md) and [AI providers](./ai_providers.md).
- **Suggestions** describes the [From incidents and From scans views](./suggestions.md), including virtual patches.

## Terminology and examples

- An **endpoint** is a host. An **API** is a URI and HTTP method.
- The sensor guides use `0.0.0.0:9000` as the log listener example.
- The scanning guide uses **Parameter Tampering** and **Directory Browsing**. The source review flags the older console labels **Parameter Tempring** and **Directory Traversal**.
- The guides use **Collections** for the menu label. The source review records a proposed rename to **Repositories**.
