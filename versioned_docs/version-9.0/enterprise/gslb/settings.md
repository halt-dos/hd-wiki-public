---
sidebar_position: 1
---

# Settings

---

## Overview

Settings control how GSLB receives and resolves DNS traffic: the addresses and ports it listens on, the upstream resolvers it uses, the certificate for encrypted DNS, caching and DNS64.

![GSLB Settings](/img/gslb/v9/settings.png)

### How to Use:
1. Go to **Stack** > **Apps** > **GSLB** > **Settings**.
2. Configure the parameters below.
3. Click **Save Changes**.

### Description:

#### **Listening IP Addresses**

Specify the list of IP addresses that will be used for listening for DNS traffic. Type an address and press Enter to add it.

```
    Accepted values: One or more IP addresses or domain names (required)
```

:::tip Example
If the GSLB server address is `192.0.2.10`, add it here. Clients then send queries to it:

`dig @192.0.2.10 www.example.com`
:::

#### **Upstream Resolvers**

Specify the upstream DNS resolvers used for recursive resolution.

```
    Accepted values: IP addresses or domain names, for example `8.8.8.8`
```

Used for names that GSLB is not authoritative for.

:::tip Example
With `8.8.8.8`, a query for a name outside your zones is resolved through `8.8.8.8`.
:::

#### **SSL Certificate**

Choose the SSL certificate to use if an SSL port is enabled. Only active certificates of the Stack are listed. See [Resources](resources.md).

```
    Accepted values: NONE / name of an uploaded certificate
```

#### **Refuse Query with no RD flag**

Respond with REFUSED to queries that do not have the Recursion Desired (RD) flag set.

```
    Accepted values: Enabled / Disabled
```

:::tip Example
`dig +norecurse @192.0.2.10 www.example.com` sends a query without the RD flag. With this option enabled, the answer is `REFUSED`.
:::

#### **Forward Blocked Domain**

Answer queries for blocked domains with the addresses you specify. Enabling this option shows the three fields below. At least one IPv4 or IPv6 value is required.

```
    Accepted values: Enabled / Disabled
```

:::tip Example
To show a "blocked" page, enter the web server of that page, such as `192.0.2.50`, in **Forwarding IPv4**. A client asking for a blocked domain receives `192.0.2.50`.
:::

![Forward Blocked Domain and DNS64 options](/img/gslb/v9/settings-forwarding-dns64.png)

#### **Forwarding IPv4**

IPv4 record values used to answer forwarded queries. Shown when **Forward Blocked Domain** is enabled.

```
    Accepted values: One or more IPv4 addresses
```

#### **Forwarding IPv6**

IPv6 record values used to answer forwarded queries. Shown when **Forward Blocked Domain** is enabled.

```
    Accepted values: One or more IPv6 addresses
```

#### **Forwarded Response TTL**

TTL of the forwarded response, in seconds. Shown when **Forward Blocked Domain** is enabled.

```
    Accepted values: Integer from 60 to 360000
```

#### **Resolver Cache Size**

```
    Accepted values: Integer (MB)
```

#### **Enable Geo Lookup**

Perform a geographical lookup on incoming queries.

```
    Accepted values: Enabled / Disabled
```

#### **Enable DNS64**

Synthesize IPv6 (AAAA) records from IPv4 (A) records for IPv6-only clients. Enabling this option shows **DNS64 prefix**.

```
    Accepted values: Enabled / Disabled
```

#### **DNS64 prefix**

IPv6 prefix used for DNS64 synthesis. Shown when **Enable DNS64** is enabled.

```
    Accepted values: IPv6 prefix, for example `64:ff9b::`
```

:::tip Example
With prefix `64:ff9b::`, a name that has only the A record `192.0.2.33` is answered to an AAAA query as `64:ff9b::c000:221`.
:::

---

## Listening Ports

:::tip Common listeners
| Service | Port | Protocol | SSL Enabled |
| ------- | ---- | -------- | ----------- |
| Standard DNS | 53 | UDP | FALSE |
| Standard DNS | 53 | TCP | FALSE |
| DNS over TLS | 853 | TLS | TRUE |
| DNS over QUIC | 853 | QUIC | TRUE |
| DNS over HTTPS | 443 | HTTPS | TRUE |
:::

The table at the bottom of the page lists each **Port**, its **Protocol** and whether **SSL** is enabled. Use the delete icon in the **Action** column to remove a port.

![Listening ports table](/img/gslb/v9/settings-ports.png)

### How to Use:
1. Click **Add Port**.
2. Enter the port, select the protocol and select whether SSL is enabled.
3. Click **Save Changes** in the dialog. The port is added to the table.
4. Click **Save Changes** at the top of the page to apply it.

![Add Port dialog](/img/gslb/v9/settings-add-port.png)

#### **Port**

Port or port range to listen on.

```
    Accepted values: 1 to 65535, or a range such as `20-65`

    Default: Blank
```

#### **Protocol**

Transport protocol of the listener.

```
    Accepted values: TCP / UDP / HTTPS / TLS / QUIC

    Default: Blank (must be selected)
```

#### **SSL Enabled**

Whether the port uses SSL. For UDP this must be FALSE.

```
    Accepted values: TRUE / FALSE

    Default: FALSE
```
