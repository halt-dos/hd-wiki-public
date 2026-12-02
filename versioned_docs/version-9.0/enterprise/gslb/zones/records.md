---
sidebar_position: 2
---

# Records

---

## Overview

Records define how GSLB answers queries in a zone. Each record has a basic definition, one or more values and, for some types, conditions that steer clients to a site.

![Records of a zone](/img/gslb/v9/records.png)

### How to Use:
1. Go to **Stack** > **Apps** > **GSLB** > **Zones** and click the zone name.
2. Click **Add Records**.
3. Enter the record details.
4. Click **Add Values**, fill in the value form and click the **Add Values** button of that form. The value appears in the table.
5. Click **Save Changes**.

Use **Search records...** to filter the list by name, domain or type. Click a record to edit it.

![Add a record](/img/gslb/v9/record-add.png)

:::tip Example: one name, two sites
Serve `www.example.com` from two data centres:

1. Create the sites `mumbai-web` and `delhi-web` in [Sites](../sites.md).
2. Add a record: Record Name `www`, Record Type `A`, TTL `60`, LB Algorithm `Round Robin`.
3. Add a value: Site `mumbai-web`, Weight `50`, Record Values `192.0.2.10`.
4. Add a value: Site `delhi-web`, Weight `50`, Record Values `198.51.100.10`.
5. Click **Save Changes**.
6. Check the answer: `dig @<listening-ip> www.example.com`.
:::

## Record

#### **Record Name**

Name of the record within the zone. A record with a blank name is listed as `@`.

```
    Accepted values: String, for example `www`

    Default: Blank
```

:::tip Example
In zone `example.com`, the name `www` answers for `www.example.com`.
:::

#### **Zone**

Zone of the record. This field is read-only and is filled in for saved records.

```
    Accepted values: Set by the system
```

#### **Record Type**

```
    Accepted values: A / AAAA / CAA / CNAME / CERT / PTR / MX / TXT / SRV / NS

    Default: A
```

#### **TTL**

Time for which resolvers may cache the answer, in seconds.

```
    Accepted values: Integer from 30 to 86408

    Default: 300
```

A low TTL makes clients notice a site failure sooner, but increases the number of queries.

#### **LB Algorithm**

Method used to choose among values. Shown for A, AAAA, CNAME, PTR, TXT and NS. See [Proximity](proximity.md).

```
    Accepted values: Least Response Time / Proximity / Round Robin / Script / None

    Default: None
```

| Algorithm | Chooses |
| --------- | ------- |
| Round Robin | Values in turn |
| Least Response Time | The value with the quickest response |
| Proximity | The site nearest to the client, see [Proximity](proximity.md) |
| Script | What your Lua script returns |
| None | No load balancing |

#### **Action Script**

Script editor (Lua). Shown when **LB Algorithm** is Script.

```
    Accepted values: Lua script

    Default: Blank
```

![Script algorithm](/img/gslb/v9/record-algorithm-script.png)

### Record Types

| Type | Value | Example |
| ---- | ----- | ------- |
| A | IPv4 address | `102.203.0.113` |
| AAAA | IPv6 address | `fe80::a2e6:69de:f4ff:48d5` |
| CAA | Flag, tag and certificate authority | `0 issuewild example.com` |
| CNAME | Fully qualified domain name | `www.example.com` |
| CERT | Type, key tag, algorithm and Base64 certificate | `1 58 2 SGFsdGRvcyBDZXJ0aWZpY2F0ZQ==` |
| PTR | Fully qualified domain name | `www.example.com` |
| MX | Priority and mail server | `10 mail.example.com` |
| TXT | Text enclosed in quotation marks | `"v=spf1 mx -all"` |
| SRV | Priority, weight, port and target | `1 10 5269 xmpp.example.com` |
| NS | Fully qualified domain name | `ns1.exampleserver.com` |

The SOA record is created with the zone and is not offered in the **Record Type** list.

:::caution
Opening the SOA record shows an empty **Record Type**. Do not save it from this form.
:::

---

## Record Values (A, AAAA, CNAME, PTR, TXT, NS)

![Add a record value](/img/gslb/v9/record-add-value.png)

#### **Site**

Site that these values belong to. Each site has one entry; adding the same site again replaces it. See [Sites](../sites.md).

```
    Accepted values: Default / name of a site

    Default: Default
```

#### **Weight**

Weight of this entry.

```
    Accepted values: Integer from 1 to 100

    Default: Blank
```

#### **Record Values**

Answer values. Type a value and press Enter.

```
    Accepted values: One or more values (required)

    Default: Blank
```

The table shows **Site**, **Weight** and **Values**. Use the delete icon to remove an entry.

---

## Record Conditions (A, AAAA, CNAME, PTR, TXT, NS)

Conditions direct matching clients to a particular site.

1. Click **New Criteria**.
2. Fill in the condition.
3. Click **Add Condition**, then **Save Changes**.

:::tip Example conditions
| Goal | Location | Negate | Condition | Values | Site |
| ---- | -------- | ------ | --------- | ------ | ---- |
| Send office users to Mumbai | Source IP | Disabled | IP Prefix | `192.168.1.0/24` | `mumbai-web` |
| Send users outside India to Singapore | Country | Enabled | Equals | `IN` | `singapore-web` |
:::

{/* REVIEW BEFORE PUBLISHING: on the build checked (2 Dec 2026), Add Condition did nothing. The handler validates a missing #Value element. */}

![Record condition form](/img/gslb/v9/record-add-condition.png)

#### **Location**

Part of the request to test.

```
    Accepted values: Source IP / Country / Destination IP

    Default: Source IP
```

#### **Priority**

Order of the condition.

```
    Accepted values: Integer from 1 to 100

    Default: Blank
```

#### **Negate**

Invert the condition.

```
    Accepted values: Enabled / Disabled

    Default: Disabled
```

#### **Condition**

Comparison to apply. Use IP Prefix with Source IP and Destination IP, and Equals with Country.

```
    Accepted values: Not Equals / Equals / IP Prefix

    Default: Blank (must be selected)
```

#### **Values**

Values to compare with.

```
    Accepted values: One or more values, for example `192.168.1.0/24` (required)

    Default: Blank
```

#### **Site**

Site used when the condition matches.

```
    Accepted values: Default / name of a site

    Default: Default
```

The table shows **Location**, **Priority**, **Negate**, **Condition**, **Value** and **Site**.

---

## MX Values

![MX values](/img/gslb/v9/record-mx.png)

#### **Priority**

Lower value means higher priority.

```
    Accepted values: 0 to 65535

    Default: 10
```

#### **Host**

Mail server.

```
    Accepted values: Domain name, for example `mail.example.com` (required)

    Default: Blank
```

:::tip Example
Priority `10` with `mail1.example.com` and priority `20` with `mail2.example.com`: mail goes to `mail1` first and to `mail2` if `mail1` is unreachable.
:::

## SRV Values

![SRV values](/img/gslb/v9/record-srv.png)

#### **Priority**

Priority of the target.

```
    Accepted values: 0 to 65535

    Default: 0
```

#### **Weight**

Relative weight among targets of equal priority.

```
    Accepted values: 0 to 65535

    Default: 0
```

#### **Port**

```
    Accepted values: 0 to 65535

    Default: 0
```

#### **Target**

Host providing the service.

```
    Accepted values: Domain name (required)

    Default: Blank
```

:::tip Example
An SRV record named `_sip._tcp` with priority `10`, weight `60`, port `5060` and target `sip.example.com` tells clients where the SIP service runs.
:::

## CAA Values

![CAA values](/img/gslb/v9/record-caa.png)

#### **Flags**

CAA flag.

```
    Accepted values: 0 to 255

    Default: 0
```

#### **Tag**

What the certificate authority is allowed to do: *Only allow specific hostnames* (`issue`), *Only allow wildcards* (`issuewild`) or *Only allow certifying email addresses* (`iodef`).

```
    Accepted values: One of the three options

    Default: Blank (select one)
```

#### **CA Domain name**

```
    Accepted values: Domain name (required)

    Default: Blank
```

:::tip Example
Tag *Only allow specific hostnames* with CA domain `letsencrypt.org` means only that authority may issue certificates for the name.
:::

## Certificate Values (CERT)

![CERT values](/img/gslb/v9/record-cert.png)

#### **Cert type**

Certificate type number. 1 PKIX, 2 SPKI, 3 PGP, 4 IPKIX, 5 ISPKI, 6 IPGP, 253 URI, 254 OID.

```
    Accepted values: 0 to 65535

    Default: 0
```

#### **Key tag**

```
    Accepted values: 0 to 65535

    Default: 0
```

#### **Algorithm**

Algorithm number. 0 NONE, 1 RSAMD5, 5 RSASHA1, 7 RSASHA1-NSEC3-SHA1, 8 RSASHA256, 10 RSASHA512, 13 ECDSAP256SHA256, 14 ECDSAP384SHA384, 15 ED25519, 16 ED448.

```
    Accepted values: 0 to 255

    Default: 0
```

#### **Certificate (Base64)**

```
    Accepted values: Base64 string (required)

    Default: Blank
```

---

## Delete a Record
Click the delete icon beside the record and confirm with **Delete**.
