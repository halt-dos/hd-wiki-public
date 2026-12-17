---
sidebar_position: 2
---

# Limit Rules

---

## Overview

Limit Rules (shown in the console as **Rate Limit Rules**) restrict the rate of DNS queries to absorb spikes and prevent abuse.

![Rate Limit Rule](/img/gslb/v9/limit-add.png)

### How to Use:
1. Go to **Stack** > **Apps** > **GSLB** > **Rules** > **Limit Rules**.
2. Click **Add Rate Limit Rule**.
3. Configure the rule and enable it.
4. Click **Save Changes**.

:::tip Example
Query Rate `200`, Query Burst `300`, Limit On `CLIENT IP`: each client has a steady query rate of 200, with short bursts allowed up to 300.
:::

### Description:

#### **Rule Name**

```
    Accepted values: String (required)

    Default: Blank
```

#### **Rule Message**

```
    Accepted values: String

    Default: Blank
```

#### **Rule Priority**

A lower value is prioritised.

```
    Accepted values: Integer

    Default: 0
```

#### **Enabled**

```
    Accepted values: Enabled / Disabled

    Default: Disabled
```

#### **Query Rate**

Allowed incoming query rate. Keep it less than or equal to Query Burst.

```
    Accepted values: Integer, at least 1

    Default: 200
```

#### **Query Burst**

Allowed incoming query burst.

```
    Accepted values: Integer

    Default: 300
```

#### **Track Duration**

Duration for which query rates are tracked, in seconds.

```
    Accepted values: Integer (seconds)

    Default: 600
```

#### **Limit On**

What the limit is counted against. Several can be selected.

```
    Accepted values: CLIENT IP / IP PREFIX / QUERY TYPE / NX DOMAIN / ASN / COUNTRY

    Default: CLIENT IP
```

Each selected item gets its own counter. For example, `CLIENT IP` counts every client separately, while `COUNTRY` counts all clients of a country together.

![Limit On options](/img/gslb/v9/limit-on-options.png)

#### **Limited FQDN**

Domain names to which the limit applies. Type a name and press Enter.

```
    Accepted values: One or more FQDNs

    Default: Blank
```
