# Inventory

The APIs seen on an endpoint, and the APIs of its collections.

## Overview

The Inventory tab lists the APIs that APID knows for the endpoint, in two views.

![Live traffic tabs and filters for the DVWA test endpoint](/img/apid/v9/demo/endpoint-inventory.png)

## How to Use

1. Go to **Stack > APID > Endpoints** and select an endpoint.
2. Open the **Inventory** tab.
3. Select **Live traffic** or **Collections**.

### Live Traffic

The APIs that the sensors and agents have seen on this endpoint. For each API the table shows the URI, methods, hits, authentication, personal data, exposure, scheme and when it was last seen. Click an API to see its path, query and body parameters, headers, cookies, response fields and findings.

| Filter | Description |
| --- | --- |
| Method | Show only APIs that use a given HTTP method |
| Type | Show one group of requests, such as sensitive file requests |
| Sort | Sort by hits or by another column |

Click **Refresh** to reload the list or **Delete** to remove selected entries. Entries that are not seen again are removed after the retention period set in [Settings > General](./settings.md#general).

### Collections

The APIs of the collections bound to the endpoint, from source code, imported specifications or traffic. If no collection is bound, the page says so.
