# Collections

Group the APIs of one application together.

## Overview

A collection holds the APIs of one application, and everything APID learns about them: the repository, its scanned versions, the bill of materials and the findings. Bind a collection to an endpoint so its live traffic is analyzed.

The Collections page lists every collection with its number of APIs, risk, critical and high findings, unauthenticated APIs, APIs handling personal data, and the state of its pull-request gate.

![Repositories view showing only OWASP test fixtures](/img/apid/v9/demo/repositories.png)

## How to Use

1. Go to **Stack > APID > Collections**.
2. Click **New collection**.
3. Enter the collection name.
4. Click **Add collection**.
5. Open the collection and attach its repository from **Settings > Repository**.
6. Bind the collection to an endpoint from the endpoint's **Settings > Collections**.

Use **Filter by collection name** to search. Click a collection to open its tabs:

| Tab | Description |
| --- | --- |
| Overview | Summary of the APIs, authentication, privilege risks and remediation, and Run a scan |
| Versions | One version per scanned commit |
| Bill of Material | SBOM, AI-BOM, SaaSBOM and CBOM |
| Findings | Dependency, code, AI, SaaS and crypto findings, with their workflow |
| Rules | Custom SAST rules for this collection's repository |
| Settings | Repository, CI/CD and Scanning |

## Description

### Collection Name

A name to identify the collection, usually the application name.

```
Accepted values: String
Default: Untitled collection
```
