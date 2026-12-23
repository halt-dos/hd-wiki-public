# Repositories

The source code repositories available to APID.

## Overview

The Repositories page lists every repository visible through a connected source control account, plus any added by hand. Attach a repository to a collection to scan it.

A repository scan reads the code itself, so it finds APIs that exist in code but are never called: unused, unreachable or not-yet-deployed APIs that no traffic sensor can see. Together with the sensors, it shows both what exists and what is actually used.

APID detects the languages and frameworks of the repository and extracts REST API endpoints with framework-aware parsing, for Java, JavaScript and TypeScript, Python, Go, PHP, Ruby, Rust and C#, including Spring, Django, Rails, NestJS, Next.js and ASP.NET.

![Demo repository catalog with OWASP Juice Shop and OWASP Vulnerable App](/img/apid/v9/demo/repositories.png)

## How to Use

1. Go to **Stack > APID > Repositories**.
2. Filter by source or search by name. Click **Refresh** to reload the list from the connected accounts.
3. To add a repository without connecting an account, click **Add Repo**.
4. Attach the repository to a collection from the collection's **Settings > Repository**. **Open collection** on a row takes you to the collection it belongs to.

| Column | Description |
| --- | --- |
| Repository | Repository name |
| Source | GitHub, GitLab, Bitbucket or another Git server |
| Default branch | The repository's default branch |
| Visibility | Public or private |
| Account | The connected account it comes from |

:::note
APID clones the repository read-only for scanning and removes the clone when the scan finishes. For pull-request setup, see [Collection Settings](./collections/settings.md#cicd).
:::

## What a Scan Finds

Every scan creates a new version of the collection for the scanned commit.

| Result | Description |
| --- | --- |
| APIs | Every REST API in the code, with its method, path, parameters and authentication |
| Sensitive data | Parameters and fields that carry personal data (PII) |
| OWASP API Top 10 | Each API mapped against the OWASP API Top 10 (2023) |
| Code findings (SAST) | Unsafe code patterns |
| Bill of material | SBOM, AI-BOM, SaaSBOM and CBOM |
| Dependencies (SCA) | Known vulnerabilities in the libraries |

## Description: Add Repo

### Source

Where the repository is hosted.

```
Accepted values: GitHub, GitLab, Bitbucket, Other Git
Default: GitHub
```

### Name

Shown in the catalog.

```
Accepted values: String
Default: Blank
```

### Repository URL

HTTPS URL of the repository.

```
Accepted values: URL starting with https://
Default: Blank
```

### Branch

Branch to read.

```
Accepted values: String
Default: main
```

### Access Token

Needed for private repositories. Do not put a user name or password in the URL.

```
Accepted values: String
Default: Blank
```
