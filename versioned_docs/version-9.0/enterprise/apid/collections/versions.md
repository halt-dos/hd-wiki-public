# Versions

Every scanned version of the source code.

## Overview

Every complete repository scan creates one version of the collection for the scanned commit, newest first. The first version is the baseline and the newest is marked **LATEST**. Only the last 10 versions are kept.

![Versions tab for the OWASP Juice Shop demo repository](/img/apid/v9/demo/collection-versions.png)

## How to Use

1. Go to **Stack > APID > Collections** and select a collection.
2. Open the **Versions** tab.
3. Click a version to open it.

| Column | Description |
| --- | --- |
| Version | Version number |
| Commit | The scanned commit |
| Branch | The scanned branch |
| Repository | The scanned repository |
| Endpoints | Number of APIs found in this version |
| Changes vs previous | APIs added or removed compared with the previous version |
| Scanned | When the version was scanned |

### Version Details

A version shows its summary (risk level, authentication, HTTP methods, data exposure and versioned URIs), the changes in this commit, and its full API inventory. Click **Export inventory** to download the inventory of the version as an Excel file.
