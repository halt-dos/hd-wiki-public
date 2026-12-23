---
sidebar_position: 11
displayed_sidebar: apid_sidebar
---

import VersionedLink from '@site/src/components/VersionedLink';

# API Discovery & Security (APID)

Haltdos APID builds an inventory of APIs from live traffic and source code. Use it to discover undocumented APIs, review findings from security scans, and track fixes.

APID is available from the stack menu: go to **Stack > APID**.

The screenshots show selected test fixtures in the [Haltdos demo stack](https://demo.haltdos.com/stack/WPKQCWTP3B/overview). The demo uses **Repositories** for the feature called **Collections** in these guides.

![APID navigation and the DVWA test endpoint in the Haltdos demo](/img/apid/v9/demo/endpoints.png)

## Benefits of Haltdos APID

### API discovery from traffic and code

Sensors learn the APIs that are actually called from network traffic, access logs and agents on your servers. Repository scans list the APIs defined in your code, with their parameters, authentication and the personal data they handle.

### Shadow, zombie and orphan API detection

APID compares live traffic with your code and its history. It finds APIs that are called but were never in the code (shadow), APIs that were removed from the code but are still called (zombie), and APIs in the code that nobody calls (orphan).

### Code and dependency security

Each repository scan runs static analysis (SAST) and builds a bill of materials: libraries (SBOM), AI models and SDKs (AI-BOM), third-party services (SaaSBOM) and certificates, keys and algorithms (CBOM). Libraries are matched against known vulnerabilities (SCA).

### Vulnerability scanning

DAST scans test a running application for common vulnerabilities, with or without logging in, on a schedule that you define or after each deployment.

### Remediation workflow

Every finding has an owner, a status and a history. Assign findings as tasks with a due date, accept or suppress risks with a reason, and track what each person has closed.

### CI/CD integration

Pull requests are checked before they merge, and a DAST scan can run after each deployment.

### WAF integration

APID suggests a WAF rule for each DAST finding and can create it on a Haltdos WAF. Virtual patches protect vulnerable libraries until they are upgraded.

## Key Terms

| Term | Description |
| --- | --- |
| Endpoint | A host name at which your traffic arrives, for example `api.example.com`. Collections are bound to an endpoint. |
| Collection | The APIs of one application. Its repository, versions, bill of materials and findings are kept under it. |
| API | One URI and method of an application, for example `GET /api/v1/orders`. |
| Sensor | A component that learns about APIs from network traffic or access logs. |
| Agent | A component installed on a server that hosts an endpoint, to see its HTTPS traffic. |
| Finding | A weakness found by a scan: a vulnerable library, an unsafe code pattern, a DAST alert or an AI, SaaS or crypto risk. |
| Scan profile | What a DAST scan checks: scan types, scope, login and fingerprint. |

New to APID? Follow the [Getting Started](./apid/getting_started.md) guide to set everything up step by step.

## Navigating Haltdos APID

| Section | Description |
| --- | --- |
| [Endpoints](./apid/endpoints/endpoints.md) | The hosts that receive your traffic: overview, inventory, vulnerabilities, change tracking, rules, agents and settings |
| [Collections](./apid/collections/collections.md) | The applications behind your endpoints: overview, versions, bill of materials, findings, rules and settings |
| [Repositories](./apid/repositories.md) | The source code repositories available to APID |
| [Sensors](./apid/sensors.md) | Where APID learns about traffic from |
| [Shadow Services](./apid/shadow_services.md) | Hosts that serve traffic but belong to no collection |
| [Incidents](./apid/incidents.md) | Dropped and recorded requests, upstream errors and server health changes |
| [Access Logs](./apid/access_logs.md) | Individual requests parsed from your servers' access logs |
| [Suggestions](./apid/suggestions.md) | Recommended WAF rules and virtual patches |
| <VersionedLink to="v9/enterprise/apid/tasks" style={{ color: '#00866a' }}>Tasks</VersionedLink> | Findings assigned to people, and what has been closed |
| Integration | Connect [source control](./apid/source_control.md), configure the [WAF integration](./apid/integration.md), and manage [AI providers](./apid/ai_providers.md) |
