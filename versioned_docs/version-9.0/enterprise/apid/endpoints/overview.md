# Overview

A summary of the APIs, vulnerabilities and traffic of an endpoint.

## Overview

The Overview tab summarizes what APID has learned about the endpoint in the selected time range. The cards at the top show:

| Card | Shows |
| --- | --- |
| Attack surface | Total APIs, how many are unauthenticated and how many handle personal data (PII) |
| Vulnerabilities | Open vulnerabilities by severity |
| API hygiene | Zombie, orphan and shadow APIs |

Below the cards, the dashboards show the API, vulnerability and traffic charts.

![Attack surface, vulnerability, and API hygiene cards for DVWA in the demo](/img/apid/v9/demo/endpoint-overview.png)

## How to Use

1. Go to **Stack > APID > Endpoints** and select an endpoint.
2. Open the **Overview** tab.
3. Use the **Collection** filter to look at one collection only.
4. Select the time range, for example Past 1 Hour, Today, This Week, This Month or a custom range, and click refresh. **Live · 10s** refreshes the charts every 10 seconds.

Every chart can be shown as a table or downloaded.

:::note
The charts only count traffic that is bound to a collection. If no collection is bound to the endpoint, they stay empty. See [Endpoint Settings](./settings.md).
:::
