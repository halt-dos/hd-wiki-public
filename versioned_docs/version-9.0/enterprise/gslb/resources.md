---
sidebar_position: 10
---

# Resources

---

## Overview

GSLB uses files and certificates stored under the Stack **Resources** menu. **Scope** selects whether an item applies to ALL, to GSLB, or to a single zone or RECURSIVE.

| Resource | Used by |
| -------- | ------- |
| Domain Feed | [DNS Firewall](firewall.md): blacklisted and whitelisted domain feed files |
| IP Feed | [Geo Filtering](geo_filtering.md): IP feeds; [DNS Firewall](firewall.md): response feed files |
| Scripts | [Sites](sites.md): health script |
| SSL Certificates | [Settings](settings.md): SSL certificate |

## Domain Feed
Click **Add Domain Feed**, enter the **Feed Name**, select the **Scope**, enter the **Content** and click **Save Changes**.

![Domain Feed](/img/gslb/v9/domain-feed-add.png)

## IP Feed
Click **Add IP Feed**, enter the **Feed Name** and **Scope**, then type the content (**Manual**) or **Upload** a file, and click **Save Changes**.

![IP Feed](/img/gslb/v9/ip-feed-add.png)

## Scripts
Click **Add Script**, enter the **Script Name**, **Scope** and **Content**, and click **Save Changes**.

![Scripts](/img/gslb/v9/script-resource-add.png)
