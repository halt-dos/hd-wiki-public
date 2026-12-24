# Endpoints

The hosts your traffic arrives at, and the collections bound to them.

## Overview

An endpoint is a host name, such as `api.example.com`, at which your traffic arrives. Bind collections to an endpoint so APID knows which application each request belongs to. The Endpoints page lists every endpoint with the number of collections and URIs bound to it.

Click an endpoint to open its tabs in the following order.

| Tab | Description |
| --- | --- |
| [Overview](./overview.md) | Charts of the endpoint's APIs, vulnerabilities and traffic |
| [Inventory](./inventory.md) | The APIs seen in live traffic, and the APIs of its collections |
| [Vulnerabilities](./vulnerabilities.md) | Findings of the endpoint's DAST scans |
| [Change Tracking](./change_tracking.md) | Schema drift, and zombie, shadow and orphan APIs |
| [Rules](./rules.md) | Custom traffic rules and DAST rules for this endpoint |
| [Agent](./agent.md) | Agents on the servers that host the endpoint |
| [Settings](./settings.md) | General, Collections, Scanning and CI/CD |

![Endpoint list showing the DVWA test endpoint and Add endpoint button](/img/apid/v9/demo/endpoints.png)

## How to Use

1. Go to **Stack > APID > Endpoints**.
2. Click **Add endpoint**.
3. Enter the domain.
4. Click **Add endpoint**.
5. Open the endpoint and bind collections to it from [Settings > Collections](./settings.md#collections).

You can also add an endpoint from the **Add endpoint** button on a row of [Shadow Services](../shadow_services.md).

To delete an endpoint, click the delete icon at the end of its row.

## Description

### Domain

The host that traffic arrives at, for example `api.example.com`. Use the same name that clients send in their requests.

```
Accepted values: Domain name
Default: Blank
```
