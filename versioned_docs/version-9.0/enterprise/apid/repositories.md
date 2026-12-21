---
sidebar_position: 3
---

# Repositories

Discover APIs and weaknesses directly from source code.

---

### Overview

The Repositories page lists every source code repository that APID scans. A repository scan reads the code itself, so it finds APIs that exist in code but have never been called: unused, unreachable or not-yet-deployed endpoints that no traffic-based sensor can see. Together with the [Sensors](./sensors.md), it shows both what exists and what is actually used.

APID detects the languages and frameworks used in the repository and extracts the REST API endpoints with framework-aware parsing. More than 30 frameworks across 11 languages are supported. Repositories hosted on GitHub, GitLab and Bitbucket can be scanned.


![Repository](/img/apid/repository.png)

### How to Use:

1. Go to **Stack** > **APID** > **Repositories**.
2. Review the repositories attached to your collections and the result of their latest scan.
3. To add a repository, open the collection and attach it from the collection's [Settings](./collections/settings.md).
4. Click **Scan** on a repository to run a scan on demand.

:::note
The repository is cloned read-only and removed from APID as soon as the scan completes. APID never writes to the repository.
:::

### What a Scan Finds

Every scan creates a new [version](./collections/versions.md) of the collection for the scanned commit. The results are shown under the collection.

| Result | Description |
| --- | --- |
| **Endpoints** | Every REST API endpoint defined in the code, with its method, path, parameters and authentication type |
| **Sensitive Data** | Parameters and fields that carry personal or sensitive data (PII) |
| **OWASP API Top 10** | Each endpoint is mapped against the OWASP API Top 10 (2023) risks |
| **Code Findings (SAST)** | Unsafe code patterns found by static analysis rules |
| **Dependencies (SCA)** | The [SBOM](./collections/sbom.md) of the application and the known vulnerabilities in its libraries, shown under [Findings](./collections/findings.md) |

### Why Scan Repositories

Comparing the code with the live traffic seen by the sensors exposes:

- **Shadow APIs**: endpoints that receive traffic but are not found in any scanned repository.
- **Orphan APIs**: endpoints that exist in code but never receive traffic.
- **Drift**: endpoints whose behaviour in traffic no longer matches the code or the declared specification.

See [Change Tracking](./endpoints/change_tracking.md) for these results.

### Description:

##### **Repository URL**

HTTPS address of the Git repository that is scanned.

```
    Accepted values: URL

    Default: Blank
```

##### **Branch**

Branch that is scanned.

```
    Accepted values: String

    Default: main
```

##### **Collection**

The collection the repository belongs to. All APIs and findings from the scan are shown under this collection.

```
    Accepted values: Existing collection

    Default: Blank
```

##### **Last Scan**

The time, commit and result of the most recent scan. Scans run on demand, on the schedule set in the collection's [Settings](./collections/settings.md), or from a CI/CD pipeline. Every scan is listed under [Tasks](./tasks.md).
