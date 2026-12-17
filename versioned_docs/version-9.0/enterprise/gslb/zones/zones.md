---
sidebar_position: 1
---

# Zones

---

## Overview

A Zone is a domain for which GSLB answers authoritatively. The Zones page lists each **Zone Name**, its **DNSSEC** status and an **Action** column.

![Zones](/img/gslb/v9/zones.png)

### How to Use:
1. Go to **Stack** > **Apps** > **GSLB** > **Zones**.
2. Click **Add Zone**.
3. Enter the zone name and choose whether DNSSEC is enabled.
4. Click **Save Changes**.

![Add Zone dialog](/img/gslb/v9/zone-add.png)

### Description:

#### **Zone Name**

Domain name of the zone. It must be unique.

```
    Accepted values: Domain name, for example `example.com` (required)

    Default: Blank
```

#### **DNSSEC**

Enable DNS Security Extensions for the zone.

```
    Accepted values: Enabled / Disabled

    Default: Disabled
```

DNSSEC signs the answers so that resolvers can verify they were not altered.

### Records created with a new zone

| Type | Name | Content |
| ---- | ---- | ------- |
| SOA | `@` | Primary name server `ns.<zone>`, contact `hostmaster.<zone>` |
| NS | `@` | Name server of the zone |
| A | `ns` | Placeholder address `127.0.0.1` |

:::note
Change the `ns` A record to the real address of your name server before delegating the domain to GSLB.
:::

Click a zone name to manage its [records](records.md).

### Delete a Zone
Click the delete icon in the **Action** column and confirm with **Delete**.
