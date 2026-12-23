# Change Tracking

How the APIs behind an endpoint change over time.

## Overview

Change Tracking compares the APIs of the collections bound to the endpoint, commit by commit, and compares live traffic with the repository code.

![Schema Drift and Zombie and Shadow views for DVWA in the demo](/img/apid/v9/demo/endpoint-change-tracking.png)

## How to Use

1. Go to **Stack > APID > Endpoints** and select an endpoint.
2. Open the **Change Tracking** tab.
3. Select **Schema Drift** or **Zombie & Shadow**.

### Schema Drift

What changed in the APIs between two scans of a collection. The first scan of a collection is its baseline. The table shows the collection, the type of change, its severity, the API, the changes detected and when they were detected.

| Change type | Description |
| --- | --- |
| Added | A new API appeared in the code |
| Removed | An API was removed from the code |
| Schema changed | The parameters, body or response of an API changed |
| Version added | A new version of an API appeared, for example `/v2` |
| Version deprecated | An API version was retired |
| Auth | The authentication of an API changed |

### Zombie & Shadow

Live traffic on the endpoint compared with the repository code and its history.

| Type | Description |
| --- | --- |
| Zombie | Still called, but removed or retired in an earlier commit |
| Shadow | Called, but never in the repository code |
| Orphan | In the latest code, but not called in the last 30 days |

Click **Run detection** to check now. The table shows the collection, type, method, URI, source, severity and when the API was detected, and can be filtered by type.

:::note
Zombie and shadow detection needs a repository attached to the collection. Without one, APID has no code to compare traffic with.
:::
