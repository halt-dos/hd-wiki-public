---
sidebar_position: 4
---

# DNS Firewall

---

## Overview

DNS Firewall blocks malicious or unwanted domains and limits the size of DNS names and responses.

![Firewall Settings](/img/gslb/v9/dns-firewall.png)

### How to Use:
1. Go to **Stack** > **Apps** > **GSLB** > **DNS Firewall**.
2. Configure the **Firewall Settings**.
3. Click **Save Changes**.

### Description:

#### **Enable Safe Search**

Enforce safe search on Google and YouTube.

```
    Accepted values: Enabled / Disabled
```

#### **Blocked DNS Category**

Block DNS by category. The console labels this field *Blocked DNS Cateogry*.

```
    Accepted values: Any of the categories listed below
```

| Category | Blocks |
| -------- | ------ |
| Malware | Domains associated with malware |
| DDNS | Dynamic DNS domains |
| Tunnel | Domains used for DNS tunnelling |
| Click Tracker | Click tracking domains |
| Shortener | URL shortening services |
| Decentralized Web Gateway | Gateways to decentralized web content |
| UnsafeSearch | Search services that do not enforce safe search |
| DNS Bypass | Services used to bypass DNS filtering |
| Tracking | User tracking domains |
| Open Storage | Open file storage services |
| Piracy | Piracy domains |
| Ad | Advertising domains |
| Phishing | Phishing domains |
| Botnet | Botnet domains |
| DGA | Domains produced by Domain Generation Algorithms |
| NRD (Newly Registered Domains) | Recently registered domains |

#### **Blacklisted Domain Feed Files**

Domain filtering files whose domains are blocked. Lists the active entries of [Resources > Domain Feed](resources.md).

```
    Accepted values: One or more domain feeds
```

#### **Blacklisted Response Feed Files**

Feeds used to filter DNS responses. Lists the active entries of [Resources > IP Feed](resources.md).

```
    Accepted values: One or more IP feeds
```

#### **Whitelisted Domain Feed Files**

Domain filtering files whose domains are allowed.

```
    Accepted values: One or more domain feeds
```

:::tip Example
Use a whitelist feed for a domain your users need that falls in a blocked category.
:::

#### **Maximum Domain level**

Maximum number of domain levels allowed.

```
    Accepted values: Integer from 2 to 127
```

:::tip Example
`a.b.example.com` has 4 levels: `a`, `b`, `example` and `com`. Very deep names are often a sign of DNS tunnelling.
:::

#### **Maximum Domain length**

Maximum length of a domain name.

```
    Accepted values: Integer from 0 to 255
```

#### **Maximum Response length**

Maximum length of the DNS query response message.

```
    Accepted values: Integer from 0 to 8192
```
