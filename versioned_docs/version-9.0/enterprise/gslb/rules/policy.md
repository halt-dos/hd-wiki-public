---
sidebar_position: 1
---

# Policy Rules

---

## Overview

A Policy Rule selects queries by domain filter and applies one or more policies, each for a source IP.

![Policy Rules](/img/gslb/v9/policy-rules.png)

### How to Use:
1. Go to **Stack** > **Apps** > **GSLB** > **Rules** > **Policy Rules**.
2. Click **Add Policy Rule** and fill in the rule.
3. Click **Add Policy**, fill in the policy and click **Save Policy** (or **Cancel** to discard it).
4. Click **Save Changes** to save the rule.

![New policy rule](/img/gslb/v9/policy-add.png)

:::tip Example rule
Refuse queries for `internal.example.com` from a guest network:

| Part | Field | Value |
| ---- | ----- | ----- |
| Rule | Filter Type | DOMAIN |
| Rule | Match Values | `internal.example.com` |
| Policy | For Source IP | `192.168.50.0/24` |
| Policy | Policy Action | Refuse |
:::

## Rule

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

Priority of the rule. A lower value is prioritised.

```
    Accepted values: Integer

    Default: 0
```

#### **Filter Type**

How queries are matched.

```
    Accepted values: ALL / PATTERN / SUFFIX / DOMAIN

    Default: ALL
```

| Filter Type | Matches | Example value |
| ----------- | ------- | ------------- |
| ALL | Every query | none |
| DOMAIN | A domain name | `www.example.com` |
| SUFFIX | Names ending with the value | `example.com` |
| PATTERN | Names matching a pattern | `ads` |

#### **Match Values**

Values to match. Hidden when Filter Type is ALL.

```
    Accepted values: One or more patterns, suffixes or domains

    Default: Blank
```

## Policy

#### **For Source IP**

Client address to which the policy applies.

```
    Accepted values: IP address or prefix (required)

    Default: Blank
```

#### **Policy Action**

Action to take.

```
    Accepted values: Drop Request / Deny / Bypass Request / Answer / Refuse / Forward / Force TCP

    Default: Drop Request
```

| Action | Behaviour | Extra fields |
| ------ | --------- | ------------ |
| Drop Request | Terminate resolution and return SERVFAIL | |
| Deny | Deny that the name exists (NXDOMAIN) | |
| Bypass Request | Let the query pass without blocking | |
| Answer | Answer with the record you define | Record Type, Values, TTL |
| Refuse | Terminate resolution and return REFUSED | |
| Forward | Forward the query to another resolver | Values |
| Force TCP | Force the client to use TCP | |

![Answer action](/img/gslb/v9/policy-action-answer.png)

#### **Record Type**

Record type of the answer. A format and example are shown below the Values field. Answer only.

```
    Accepted values: A / AAAA / CAA / CNAME / CERT / PTR / MX / TXT / SRV / NS / SOA

    Default: A
```

#### **Values**

For Answer, the record data. For Forward, the resolver IP address.

```
    Accepted values: One or more values (required)

    Default: Blank
```

#### **TTL**

TTL of the answer in seconds. Answer only.

```
    Accepted values: Integer (required)

    Default: Blank
```

:::tip Example
Action `Answer`, Record Type `A`, Values `192.0.2.50`, TTL `60` returns `192.0.2.50` for the matched names.
:::

![Forward action](/img/gslb/v9/policy-action-forward.png)

The **Policies** table shows **Rule Action**, **Parameter**, **Value**, **Record Type** and **TTL**. Use the pencil icon to edit a policy and the delete icon to remove it.
