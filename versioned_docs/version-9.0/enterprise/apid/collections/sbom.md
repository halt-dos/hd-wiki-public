# Bill of Material

What an application is built from and what it depends on.

## Overview

Every repository scan builds four bills of material for the collection. Select one at the top of the tab.

| Bill | Lists |
| --- | --- |
| SBOM | Libraries and frameworks, with version, ecosystem, direct or indirect dependency, and known vulnerabilities |
| AI-BOM | AI models, providers, SDKs, MCP servers, agent instructions and AI coding tools found in the code |
| SaaSBOM | Third-party services the code calls, with category, region and the credentials they use |
| CBOM | Certificates, keys, algorithms and crypto libraries, with expiry dates and known CVEs |

Each list shows the risks found for its components. Use the version bar to pick a version and **Compare** it with another; the **Changed only** filter shows what was added, removed, upgraded or downgraded.

![SBOM, AI-BOM, SaaSBOM, and CBOM tabs for OWASP Juice Shop](/img/apid/v9/demo/collection-sbom.png)

## How to Use

1. Go to **Stack > APID > Collections** and select a collection.
2. Open **Bill of Material** and select SBOM, AI-BOM, SaaSBOM or CBOM.
3. Search, or filter by risk and by change.
4. Click a component to see its details.

### Import an SBOM

To add your own SBOM, open **SBOM**, click **Import SBOM**, select the file and click **Import**. The page shows the latest import.

```
Accepted values: CycloneDX JSON file, such as the output of cdxgen
Default: Blank
```

:::note
Each scan type shows its newest run. A scan that ran only SAST keeps the earlier SBOM.
:::
