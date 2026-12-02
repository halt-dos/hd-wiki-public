---
sidebar_position: 7
---

# Incidents

---

## Overview

Incidents list dropped queries and changes in site health. The bar beside each incident is red for a drop or an unhealthy site, and green for a site that has become healthy.

![Incidents](/img/gslb/v9/incidents.png)

### How to Use:
1. Go to **Stack** > **Apps** > **GSLB** > **Incidents**.
2. Select the **Date Range**, **Category** and **Resource**.
3. Click an incident to see its details.

### Filters

| Control | Description |
| ------- | ----------- |
| Search box | Filter incidents by the values you enter |
| Date Range | Past 5 Minutes, Past 1 Hour, Today (default), This Week, This Month or Custom Range |
| Category | ALL (default), DROP or HEALTH |
| Resource | All of GSLB (default) or a single zone or RECURSIVE |
| Auto Refresh | When on, reloads every 10 seconds and shows the past 5 minutes. Off by default |

![Date Range](/img/gslb/v9/incident-date-range.png)

### Health Incident Information

Incident Id, Timestamp, Instance Id, Health State (HEALTHY or UNHEALTHY), Site Name and SiteIp.

:::tip Example
If a site stops responding, an `UNHEALTHY` entry appears with its Site Name and SiteIp. A `HEALTHY` entry follows when it recovers.
:::

### Drop Incident Information

Incident Id, Timestamp, Instance Id, Query Domain, Action, Attack Type, Attack Severity, Drop Category, Query Type, Source IP and Country.

| Code | Drop Category |
| ---- | ------------- |
| 100 | Domain Blacklist |
| 101 | DDNS Blocking |
| 102 | Domain Bypass |
| 103 | No Safe Search Blocking |
| 104 | Shortened Domain Blocking |
| 105 | Newly Registered Domain Blocking (1 week) |
| 106 | Newly Registered Domain Blocking (1 month) |
| 200 | Native Domains Blocking |
| 201 | Domain Whitelisting |
| 202 | Domain Blacklist |
| 300 | Domain Category Blocking: Adult |
| 301 | Domain Category Blocking: Advertising |
| 302 | Domain Category Blocking: Chatting |
| 303 | Domain Category Blocking: Dating |
| 304 | Domain Category Blocking: Drugs / Pharmaceutical |
| 305 | Domain Category Blocking: Gambling |
| 306 | Domain Category Blocking: Gaming |
| 307 | Domain Category Blocking: Media |
| 308 | Domain Category Blocking: Phishing |
| 309 | Domain Category Blocking: E-Commerce |
| 310 | Domain Category Blocking: Social Media |
| 311 | Domain Category Blocking: Sports |
| 312 | Domain Category Blocking: Piracy |
| 313 | Domain Category Blocking: Violence |
| 314 | Domain Category Blocking: Cartoons / Anime |
| 315 | Domain Category Blocking: Hacking |
| 316 | Domain Category Blocking: Proxies |
| 317 | Domain Category Blocking: Remote Access |
| 318 | Domain Category Blocking: Pirated Software |
| 1000 | High Risk Factor Domain |
| 1001 | Abnormal Domain: Domain Length |
| 1002 | Abnormal Domain: Sub-Domain Count |
| 1003 | Abnormal Response: Response Size |

### Export

Click **Export** to generate a report for the selected filters. The console confirms that the file was generated; download it from the **Events** page.
