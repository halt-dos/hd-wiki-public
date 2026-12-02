---
sidebar_position: 3
---

# Geo Filtering

---

## Overview

Geo Filtering restricts DNS traffic by source address and location.

![Geo Filtering](/img/gslb/v9/geo-filtering.png)

### How to Use:
1. Go to **Stack** > **Apps** > **GSLB** > **Geo Filtering**.
2. Configure the lists below.
3. Click **Save Changes**.

### Description:

#### **BlackListed IP Prefixes**

IPs that will be permanently disallowed. Type a prefix and press Enter.

```
    Accepted values: Up to 1000 IP prefixes, for example `192.168.1.0/24`

    Default: Blank
```

:::tip Example
`203.0.113.0/24` covers a whole range; `203.0.113.7/32` covers a single address.
:::

#### **WhiteListed IP Prefixes**

IPs that will be permanently allowed.

```
    Accepted values: Up to 1000 IP prefixes

    Default: Blank
```

#### **BlackListed IP Feeds**

IP feeds whose addresses will be permanently disallowed. Feeds are managed under [Resources > IP Feed](resources.md).

```
    Accepted values: One or more IP feeds

    Default: Blank
```

#### **BlackListed Countries**

Countries that will be permanently disallowed. Start typing to search.

```
    Accepted values: Up to 249 entries. Each country is listed as `<Country>` and as `Not <Country>`

    Default: Blank
```

![Country selection](/img/gslb/v9/geo-countries.png)

:::tip Example
Selecting `China` blocks queries from China. Selecting `Not India` blocks queries from every country except India.
:::

Choosing `Not <Country>` blocks traffic from everywhere except that country. The same country cannot be selected both as `<Country>` and as `Not <Country>`; the console reports *Invalid countries selected*.
